// Painel de comparação: cada folha, recorte do vídeo (esq) × site (dir).
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

// [rótulo, imgVideo, cx, cy, meia-janela, imgSite, cx, cy, meia-janela]
const SHOT_PEAR = "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 111136.png";
const SHOT_APPLE = "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png";
const SHOT_EXOTIC = "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 104039.png";
const ROWS = [
  ["pear-TL", SHOT_PEAR, 192, 130, 160, "tools/out/site-f0.png", 589, 182, 117],
  ["pear-BR", SHOT_PEAR, 635, 745, 95, "tools/out/site-f0.png", 913, 631, 69],
  ["apple-TL", SHOT_APPLE, 122, 120, 150, "tools/out/site-f1.png", 566, 215, 123],
  ["apple-BR", SHOT_APPLE, 535, 715, 95, "tools/out/site-f1.png", 904, 703, 78],
  ["exotic-TR", SHOT_EXOTIC, 585, 160, 140, "tools/out/site-f2.png", 909, 189, 147],
  ["exotic-BL", SHOT_EXOTIC, 198, 740, 105, "tools/out/site-f2.png", 501, 800, 110],
];

const CELL = 240;
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

const imgs = {};
for (const r of ROWS) for (const f of [r[1], r[5]])
  if (!imgs[f]) imgs[f] = "data:image/png;base64," + readFileSync(f).toString("base64");

for (const r of ROWS) {
  const png = await page.evaluate(async ({ r, imgs, CELL }) => {
    const loaded = {};
    for (const f of [r[1], r[5]]) {
      const im = new Image();
      im.src = imgs[f];
      await im.decode();
      loaded[f] = im;
    }
    const [, vf, vx, vy, vr, sf, sx, sy, sr] = r;
    const c = document.createElement("canvas");
    c.width = CELL * 2 + 12;
    c.height = CELL;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(loaded[vf], vx - vr, vy - vr, vr * 2, vr * 2, 0, 0, CELL, CELL);
    ctx.drawImage(loaded[sf], sx - sr, sy - sr, sr * 2, sr * 2, CELL + 12, 0, CELL, CELL);
    return c.toDataURL("image/png").split(",")[1];
  }, { r, imgs, CELL });
  writeFileSync(`tools/out/lb-${r[0]}.png`, Buffer.from(png, "base64"));
  console.log(`ok tools/out/lb-${r[0]}.png`);
}
await browser.close();
