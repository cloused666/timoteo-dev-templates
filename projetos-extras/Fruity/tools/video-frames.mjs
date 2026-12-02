// Extrai frames de um mp4 (H.264 → precisa de Edge/Chrome do sistema).
// Uso: node tools/video-frames.mjs <video> <prefixo-saída> <t0,t1,t2,...>
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const [video, prefix, timesArg] = process.argv.slice(2);
const times = timesArg.split(",").map(Number);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const url = "data:video/mp4;base64," + readFileSync(video).toString("base64");

const frames = await page.evaluate(async ({ url, times }) => {
  const v = document.createElement("video");
  v.src = url;
  v.muted = true;
  await new Promise((ok, err) => {
    v.onloadedmetadata = ok;
    v.onerror = () => err(new Error("video load failed"));
  });
  const W = v.videoWidth, H = v.videoHeight;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const out = [];
  for (const t of times) {
    v.currentTime = Math.min(t, v.duration - 0.05);
    await new Promise((ok) => (v.onseeked = ok));
    ctx.drawImage(v, 0, 0);
    out.push(c.toDataURL("image/png").split(",")[1]);
  }
  return { out, W, H, dur: v.duration };
}, { url, times });

console.log(`video ${frames.W}x${frames.H} dur=${frames.dur.toFixed(2)}s`);
frames.out.forEach((b64, i) => {
  const f = `${prefix}-t${times[i]}.png`;
  writeFileSync(f, Buffer.from(b64, "base64"));
  console.log("ok", f);
});
await browser.close();
