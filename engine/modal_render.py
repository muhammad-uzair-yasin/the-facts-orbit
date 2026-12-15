"""Render a staged Remotion episode on Modal, split across parallel containers.

Usage (from the repo root, after the episode's stage.sh):
    modal run engine/modal_render.py --slug sleep3am --comp Sleep3AM --entry engine/src/build_sleep3am/entry.tsx \
        --out episodes/longform-01-wake-up-at-3am/render.mp4 [--frames 0-299] [--chunk 900]

How it works
  1. Locally: `remotion bundle` with a minimal public dir (font + this project only) -> a static bundle folder.
  2. The bundle is uploaded to the Modal Volume "facts-orbit-render".
  3. Each container renders one frame range (video only, muted) with Remotion's own headless Chrome.
  4. Locally: chunks are joined losslessly (ffmpeg concat) and the narration is muxed in once, so there are
     no audio clicks at chunk seams. Narration starts at frame 15 (0.5 s), same as the film.
No secrets are needed: the Modal CLI login on this machine is used.
"""
import os, shutil, subprocess, tempfile, time
import modal

APP = modal.App("facts-orbit-render")
VOL = modal.Volume.from_name("facts-orbit-render", create_if_missing=True)
HERE = os.path.dirname(os.path.abspath(__file__))

image = (
    modal.Image.from_registry("node:20-bookworm-slim", add_python="3.11")
    .apt_install("ffmpeg", "libnss3", "libdbus-1-3", "libatk1.0-0", "libgbm-dev", "libasound2", "libxrandr2",
                 "libxkbcommon-dev", "libxfixes3", "libxcomposite1", "libxdamage1", "libatk-bridge2.0-0",
                 "libpango-1.0-0", "libcairo2", "libcups2", "fonts-noto-color-emoji")
    .add_local_file(os.path.join(HERE, "package.json"), "/eng/package.json", copy=True)
    .add_local_file(os.path.join(HERE, "package-lock.json"), "/eng/package-lock.json", copy=True)
    .run_commands("cd /eng && npm ci --no-audit --no-fund && npx remotion browser ensure")
)


@APP.function(image=image, volumes={"/vol": VOL}, cpu=8.0, memory=8192, timeout=3600)
def render_chunk(bundle: str, comp: str, a: int, b: int, idx: int) -> bytes:
    out = f"/tmp/chunk_{idx:03d}.mp4"
    t = time.time()
    subprocess.run(["npx", "remotion", "render", f"/vol/{bundle}", comp, out, f"--frames={a}-{b}", "--muted",
                    "--codec=h264", "--crf=18", "--concurrency=8", "--timeout=180000", "--log=error"],
                   cwd="/eng", check=True)
    print(f"chunk {idx} frames {a}-{b} done in {time.time() - t:.0f}s")
    return open(out, "rb").read()


@APP.local_entrypoint()
def main(slug: str, comp: str, entry: str, out: str, frames: str = "", chunk: int = 900):
    repo = os.path.dirname(HERE)
    tmp = tempfile.mkdtemp(prefix="fo_render_")
    pub = os.path.join(tmp, "public")
    os.makedirs(os.path.join(pub, "projects"))
    shutil.copy(os.path.join(HERE, "public", "inter800.woff2"), pub)
    shutil.copytree(os.path.join(HERE, "public", "projects", slug), os.path.join(pub, "projects", slug))
    bdir = os.path.join(tmp, "bundle")
    print("bundling locally ...")
    subprocess.run(["npx", "remotion", "bundle", os.path.abspath(entry), f"--public-dir={pub}", f"--out-dir={bdir}",
                    "--log=error"], cwd=HERE, check=True)
    total = int(subprocess.check_output(["node", "-e",
        "const s=require('fs').readFileSync(process.argv[1],'utf8');console.log(s.match(/TOTAL = (\\d+)/)[1])",
        os.path.join(os.path.dirname(os.path.abspath(entry)), "words.ts")]).decode().strip())
    a0, b0 = (map(int, frames.split("-")) if frames else (0, total - 1))
    print(f"uploading bundle to volume ({slug}) ...")
    with VOL.batch_upload(force=True) as up:
        up.put_directory(bdir, f"/{slug}")
    ranges = [(a, min(a + chunk - 1, b0)) for a in range(a0, b0 + 1, chunk)]
    print(f"rendering frames {a0}-{b0} in {len(ranges)} chunks on Modal ...")
    t = time.time()
    parts = list(render_chunk.starmap([(slug, comp, a, b, i) for i, (a, b) in enumerate(ranges)]))
    print(f"all chunks back in {time.time() - t:.0f}s")
    lst = os.path.join(tmp, "list.txt")
    with open(lst, "w") as f:
        for i, data in enumerate(parts):
            p = os.path.join(tmp, f"c{i:03d}.mp4"); open(p, "wb").write(data); f.write(f"file '{p}'\n")
    video = os.path.join(tmp, "video.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", video], check=True)
    wav = os.path.join(HERE, "public", "projects", slug, "narration.wav")
    start_s = max(0.0, (15 - a0) / 30.0)
    skip_s = max(0.0, (a0 - 15) / 30.0)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", video, "-ss", f"{skip_s:.3f}", "-i", wav,
                    "-filter_complex", f"[1:a]adelay={int(start_s * 1000)}:all=1[a]", "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest" if frames else "-y", out], check=True)
    print(f"done -> {out}")
    shutil.rmtree(tmp, ignore_errors=True)
