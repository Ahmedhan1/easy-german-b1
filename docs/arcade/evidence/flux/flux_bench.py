# Queue one FLUX.1 schnell (GGUF Q4_K_S) image on the local ComfyUI and time it.
# usage: python3 flux_bench.py "<prompt>" <width> <height> <steps> <seed> <prefix>
import json, sys, time, urllib.request
prompt, W, H, steps, seed, prefix = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
wf = {
  "1": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": "flux1-schnell-Q4_K_S.gguf"}},
  "2": {"class_type": "DualCLIPLoaderGGUF", "inputs": {"clip_name1": "t5-v1_1-xxl-encoder-Q5_K_M.gguf", "clip_name2": "clip_l.safetensors", "type": "flux"}},
  "3": {"class_type": "VAELoader", "inputs": {"vae_name": "ae.safetensors"}},
  "4": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["2", 0]}},
  "5": {"class_type": "EmptySD3LatentImage", "inputs": {"width": W, "height": H, "batch_size": 1}},
  "6": {"class_type": "KSampler", "inputs": {"model": ["1", 0], "positive": ["4", 0], "negative": ["4", 0], "latent_image": ["5", 0], "seed": seed, "steps": steps, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
  "7": {"class_type": "VAEDecode", "inputs": {"samples": ["6", 0], "vae": ["3", 0]}},
  "8": {"class_type": "SaveImage", "inputs": {"images": ["7", 0], "filename_prefix": prefix}},
}
B = "http://127.0.0.1:8188"
t0 = time.time()
r = json.load(urllib.request.urlopen(urllib.request.Request(B + "/prompt", data=json.dumps({"prompt": wf}).encode(), headers={"Content-Type": "application/json"})))
pid = r["prompt_id"]; print("queued", pid, flush=True)
while True:
    time.sleep(10)
    h = json.load(urllib.request.urlopen(B + "/history/" + pid))
    if pid in h:
        st = h[pid].get("status", {}); out = h[pid].get("outputs", {})
        files = [i["filename"] for o in out.values() for i in o.get("images", [])]
        print(json.dumps({"status": st.get("status_str"), "seconds": round(time.time() - t0, 1), "files": files, "W": W, "H": H, "steps": steps, "seed": seed}), flush=True)
        if st.get("status_str") == "error": print(json.dumps(st.get("messages"))[:2000])
        break
