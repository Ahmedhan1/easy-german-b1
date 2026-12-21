// Minimal AWS Signature V4 for R2's S3 API (PutObject / HeadObject), so copied files keep their custom metadata
// (x-amz-meta-*). The R2 REST API of Cloudflare cannot set custom metadata; the homework ownership check reads it.
// R2 S3 credentials come from a Cloudflare API token (documented by Cloudflare): access key id = the token's id,
// secret access key = SHA-256 (hex) of the token value. The token value never leaves the process.
import crypto from "node:crypto";

const sha256hex = (b) => crypto.createHash("sha256").update(b).digest("hex");
const hmac = (k, s) => crypto.createHmac("sha256", k).update(s).digest();
const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());

export function s3Keys(tokenId, tokenValue) { return { id: tokenId, secret: sha256hex(tokenValue) }; }

// sign a request; returns the headers to send. path = "/bucket/key" (key segments get URI-encoded here)
export function sign({ method, host, path, query = "", headers = {}, body = "", keys, region = "auto", service = "s3", now = new Date() }) {
  const amz = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""), day = amz.slice(0, 8);
  const payload = typeof body === "string" && body === "UNSIGNED-PAYLOAD" ? body : sha256hex(body);
  const h = { ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), String(v).trim()])), host, "x-amz-date": amz, "x-amz-content-sha256": payload };
  const names = Object.keys(h).sort();
  const canonPath = path.split("/").map((s) => enc(decodeURIComponent(s))).join("/");
  const canon = [method, canonPath, query, names.map((n) => `${n}:${h[n]}\n`).join(""), names.join(";"), payload].join("\n");
  const scope = `${day}/${region}/${service}/aws4_request`;
  const sts = ["AWS4-HMAC-SHA256", amz, scope, sha256hex(canon)].join("\n");
  const kSig = hmac(hmac(hmac(hmac("AWS4" + keys.secret, day), region), service), "aws4_request");
  const sig = crypto.createHmac("sha256", kSig).update(sts).digest("hex");
  return { ...h, authorization: `AWS4-HMAC-SHA256 Credential=${keys.id}/${scope}, SignedHeaders=${names.join(";")}, Signature=${sig}`, _canon: canon, _sts: sts };
}

export function r2s3(account, keys) {
  const host = `${account}.r2.cloudflarestorage.com`;
  const call = async (method, bucket, key, { body, headers = {} } = {}) => {
    const path = `/${bucket}/${key.split("/").map(encodeURIComponent).join("/")}`;
    const s = sign({ method, host, path, headers, body: body || "", keys });
    const { _canon, _sts, host: _h, ...send } = s;
    for (let i = 0; ; i++) {
      const r = await fetch(`https://${host}${path}`, { method, headers: send, body: method === "PUT" ? body : undefined }).catch((e) => ({ ok: false, status: 0, e }));
      if ((r.status === 0 || r.status === 429 || r.status >= 500) && i < 5) { await new Promise((x) => setTimeout(x, 1500 * (i + 1))); continue; }
      return r;
    }
  };
  return {
    put: (bucket, key, buf, { contentType, meta = {} } = {}) => call("PUT", bucket, key, {
      body: buf, headers: { ...(contentType ? { "content-type": contentType } : {}), ...Object.fromEntries(Object.entries(meta).map(([k, v]) => ["x-amz-meta-" + k.toLowerCase(), String(v)])) },
    }),
    head: (bucket, key) => call("HEAD", bucket, key),
  };
}
