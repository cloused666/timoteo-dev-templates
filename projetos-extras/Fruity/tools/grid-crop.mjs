// Recorta com grade de 50px (coords da imagem original) para medição visual.
// Uso: node tools/grid-crop.mjs <img> <out> <x0> <y0> <x1> <y1> [scale]
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const [img, out, x0, y0, x1, y1, scale = "1.5"] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const url = "data:image/png;base64," + readFileSync(img).toString("base64");
const png = await page.evaluate(async ({ url, x0, y0, x1, y1, scale }) => {
  const im = new Image();
  im.src = url;
  await im.decode();
  const w = x1 - x0, h = y1 - y0;
  const c = document.createElement("canvas");
  c.width = w * scale; c.height = h * scale;
  const ctx = c.getContext("2d");
  ctx.drawImage(im, x0, y0, w, h, 0, 0, w * scale, h * scale);
  ctx.strokeStyle = "rgba(255,0,0,.55)";
  ctx.fillStyle = "red";
  ctx.font = "bold 11px monospace";
  ctx.lineWidth = 1;
  for (let gx = Math.ceil(x0 / 50) * 50; gx <= x1; gx += 50) {
    const px = (gx - x0) * scale;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, c.height); ctx.stroke();
    ctx.fillText(String(gx), px + 2, 11);
  }
  for (let gy = Math.ceil(y0 / 50) * 50; gy <= y1; gy += 50) {
    const py = (gy - y0) * scale;
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(c.width, py); ctx.stroke();
    ctx.fillText(String(gy), 2, py - 2);
  }
  return c.toDataURL("image/png").split(",")[1];
}, { url, x0: +x0, y0: +y0, x1: +x1, y1: +y1, scale: +scale });
writeFileSync(out, Buffer.from(png, "base64"));
console.log("ok", out);
await browser.close();
