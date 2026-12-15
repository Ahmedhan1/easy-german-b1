#!/usr/bin/env python3
"""Local-only relay from the dev Worker to Groq, for benchmarks in a cloud test environment.

The local Worker (wrangler dev) talks to the network directly, so a key that the environment's HTTPS proxy adds
never reaches its requests. With GROQ_DEV_RELAY=http://127.0.0.1:<port> in .dev.vars the Worker sends its Groq calls
here instead; this relay forwards them through HTTPS_PROXY, which adds the key. The relay never sees, stores or prints
a key: it replaces the Authorization header with a placeholder that the proxy overwrites.

Every call is written to a ledger (JSON lines): time, path, model, HTTP status, time to first byte, total time,
token usage, audio seconds, error text and Groq's rate-limit headers. Nothing else of the request or answer is kept.

    python3 tools/groq_dev_relay.py --port 8790 --ledger /path/to/ledger.jsonl
"""
import argparse, io, json, os, threading, time, wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import requests

UP = "https://api.groq.com"
LOCK = threading.Lock()


def audio_seconds(body, ctype):
    """Length of an uploaded WAV inside a multipart body (0 when it cannot be read)."""
    try:
        i = body.find(b"RIFF")
        if i < 0:
            return 0
        w = wave.open(io.BytesIO(body[i:]))
        return round(w.getnframes() / float(w.getframerate()), 2)
    except Exception:
        return 0


class Relay(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    ledger = None

    def log_message(self, *a):
        pass

    def write(self, rec):
        with LOCK, open(self.ledger, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")

    def do_GET(self):
        self.forward(None)

    def do_POST(self):
        n = int(self.headers.get("content-length") or 0)
        self.forward(self.rfile.read(n) if n else b"")

    def forward(self, body):
        if not self.path.startswith("/openai/v1/"):
            self.send_error(404)
            return
        t0 = time.time()
        rec = {"t": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "path": self.path, "method": self.command}
        hdr = {"Authorization": "Bearer proxy-injected"}
        ctype = self.headers.get("content-type")
        if ctype:
            hdr["Content-Type"] = ctype
        if body and ctype and ctype.startswith("application/json"):
            try:
                j = json.loads(body)
                rec.update(model=j.get("model"), stream=bool(j.get("stream")), max_tokens=j.get("max_tokens"),
                           messages=len(j.get("messages") or []))
            except Exception:
                pass
        elif body and ctype and ctype.startswith("multipart/"):
            rec["audio_s"] = audio_seconds(body, ctype)
            rec["upload_bytes"] = len(body)
            for name in (b"whisper-large-v3-turbo", b"whisper-large-v3"):
                if name in body:
                    rec["model"] = name.decode()
                    break
        try:
            r = requests.request(self.command, UP + self.path, headers=hdr, data=body, stream=True, timeout=(10, 120))
        except Exception as e:
            rec.update(status=0, error=type(e).__name__, ms_total=round((time.time() - t0) * 1000))
            self.write(rec)
            self.send_error(502)
            return
        rec["status"] = r.status_code
        rec["ratelimit"] = {k[len("x-ratelimit-"):]: v for k, v in r.headers.items() if k.lower().startswith("x-ratelimit-")}
        self.send_response(r.status_code)
        for k in ("content-type", "retry-after"):
            if r.headers.get(k):
                self.send_header(k, r.headers[k])
        self.send_header("transfer-encoding", "chunked")
        self.end_headers()
        first, tail, usage = None, b"", None
        try:
            for chunk in r.iter_content(chunk_size=None):
                if not chunk:
                    continue
                if first is None:
                    first = time.time()
                tail = (tail + chunk)[-6000:]
                self.wfile.write(b"%x\r\n%s\r\n" % (len(chunk), chunk))
                self.wfile.flush()
                if b'"usage"' in chunk:
                    for line in chunk.decode("utf-8", "ignore").splitlines():
                        line = line[5:].strip() if line.startswith("data:") else line
                        try:
                            j = json.loads(line)
                        except Exception:
                            continue
                        u = (j.get("x_groq") or {}).get("usage") or j.get("usage")
                        if u:
                            usage = u
            self.wfile.write(b"0\r\n\r\n")
        except (BrokenPipeError, ConnectionResetError):
            rec["client_gone"] = True
        if usage is None:
            try:
                j = json.loads(tail.decode("utf-8", "ignore"))
                usage = j.get("usage") or (j.get("x_groq") or {}).get("usage")
            except Exception:
                pass
        if r.status_code >= 400:
            rec["error"] = tail.decode("utf-8", "ignore")[:300]
        rec["usage"] = usage
        rec["ms_first_byte"] = round(((first or time.time()) - t0) * 1000)
        rec["ms_total"] = round((time.time() - t0) * 1000)
        self.write(rec)


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--port", type=int, default=8790)
    a.add_argument("--ledger", default=os.environ.get("GROQ_LEDGER", "groq_ledger.jsonl"))
    o = a.parse_args()
    Relay.ledger = o.ledger
    print(f"relay on http://127.0.0.1:{o.port} -> {UP} (ledger {o.ledger})", flush=True)
    ThreadingHTTPServer(("127.0.0.1", o.port), Relay).serve_forever()


if __name__ == "__main__":
    main()
