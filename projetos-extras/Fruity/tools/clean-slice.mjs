// Remove a mancha cinza (resto de recorte) do apple-slice-tl.png:
// pixels neutros (r≈g≈b) de valor médio na metade direita viram transparentes.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const SRC = "public/figma/apple-slice-tl.png";
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const url = "data:image/png;base64," + readFileSync(SRC).toString("base64");

const out = await page.evaluate(async ({ url }) => {
  const im = new Image();
  im.src = url;
  await im.decode();
  const W = im.naturalWidth, H = im.naturalHeight;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.drawImage(im, 0, 0);
  const id = ctx.getImageData(0, 0, W, H);
  const d = id.data;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (d[i + 3] === 0) continue;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const neutralish = mx - mn < 30;
      const v = mx / 255;
      // mancha: cinza médio na metade direita (a fatia ali é vermelha ou creme)
      if (x > W * 0.55 && neutralish && v > 0.3 && v < 0.9) d[i + 3] = 0;
      else if (x > W * 0.8) {
        // na ponta: só sobrevive o que é claramente fatia (vermelho ou creme)
        let h = 0;
        const s = mx === 0 ? 0 : (mx - mn) / mx;
        if (mx !== mn) {
          if (mx === r) h = 60 * ((g - b) / (mx - mn));
          else if (mx === g) h = 60 * (2 + (b - r) / (mx - mn));
          else h = 60 * (4 + (r - g) / (mx - mn));
        }
        if (h < 0) h += 360;
        const red = s > 0.3 && (h >= 315 || h <= 45);
        const cream = v > 0.88 && s < 0.35;
        if (!red && !cream) d[i + 3] = 0;
      }
      // além da ponta real da fatia só há névoa — corte com fade
      if (x > 172) d[i + 3] = Math.min(d[i + 3], Math.max(0, 255 - (x - 172) * 64));
    }
  ctx.putImageData(id, 0, 0);
  // preview em fundo rosa 3x
  const p = document.createElement("canvas");
  p.width = W * 3; p.height = H * 3;
  const px = p.getContext("2d");
  px.fillStyle = "#ffa3be";
  px.fillRect(0, 0, p.width, p.height);
  px.imageSmoothingEnabled = false;
  px.drawImage(c, 0, 0, W, H, 0, 0, W * 3, H * 3);
  return { clean: c.toDataURL("image/png").split(",")[1], prev: p.toDataURL("image/png").split(",")[1] };
}, { url });

writeFileSync("tools/out/slice-clean.png", Buffer.from(out.clean, "base64"));
writeFileSync("tools/out/slice-clean-preview.png", Buffer.from(out.prev, "base64"));
console.log("ok — revisar tools/out/slice-clean-preview.png antes de instalar");
await browser.close();
