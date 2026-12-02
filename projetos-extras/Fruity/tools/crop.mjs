// Recorta regiões de uma imagem para inspeção. Uso:
// node tools/crop.mjs <img> <out> <x0> <y0> <x1> <y1> [scale]
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const [img, out, x0, y0, x1, y1, scale = "3"] = process.argv.slice(2);
const browser = await chromium.launch();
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
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(im, x0, y0, w, h, 0, 0, w * scale, h * scale);
  return c.toDataURL("image/png").split(",")[1];
}, { url, x0: +x0, y0: +y0, x1: +x1, y1: +y1, scale: +scale });
writeFileSync(out, Buffer.from(png, "base64"));
console.log("ok", out);
await browser.close();
