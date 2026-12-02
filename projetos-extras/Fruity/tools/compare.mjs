// Lado a lado site × figma: recorta a mesma região (em % do frame) das duas
// imagens e cola numa prancheta única para inspeção.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const PAIRS = [
  { id: "pear", site: "tools/out/site-f0.png", figma: "ref/figma/frame-pear.png" },
  { id: "apple", site: "tools/out/site-f1.png", figma: "ref/figma/frame-apple.png" },
  { id: "exotic", site: "tools/out/site-f2.png", figma: "ref/figma/frame-exotic.png" },
];
// regiões de interesse em % (x0,y0,x1,y1) por sabor: topo e base da lata
const ROIS = {
  pear: [
    [30, 5, 55, 32],
    [52, 55, 75, 82],
  ],
  apple: [
    [26, 5, 52, 32],
    [52, 52, 78, 80],
  ],
  exotic: [
    [50, 5, 76, 32],
    [26, 52, 52, 80],
  ],
};

const browser = await chromium.launch();
const page = await browser.newPage();

for (const p of PAIRS) {
  const siteUrl = "data:image/png;base64," + readFileSync(p.site).toString("base64");
  const figUrl = "data:image/png;base64," + readFileSync(p.figma).toString("base64");
  const png = await page.evaluate(async ({ siteUrl, figUrl, rois }) => {
    const load = async (u) => {
      const im = new Image();
      im.src = u;
      await im.decode();
      return im;
    };
    const site = await load(siteUrl);
    const fig = await load(figUrl);
    const OUT_W = 520; // largura de cada recorte na prancheta
    const rows = [];
    let totalH = 0;
    for (const [x0, y0, x1, y1] of rois) {
      const h = ((y1 - y0) / (x1 - x0)) * OUT_W;
      rows.push(h);
      totalH += h + 8;
    }
    const c = document.createElement("canvas");
    c.width = OUT_W * 2 + 8;
    c.height = totalH;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, c.width, c.height);
    let y = 0;
    rois.forEach(([x0, y0, x1, y1], i) => {
      const h = rows[i];
      for (const [img, ox] of [[site, 0], [fig, OUT_W + 8]]) {
        const sw = img.naturalWidth, sh = img.naturalHeight;
        ctx.drawImage(
          img,
          (x0 / 100) * sw, (y0 / 100) * sh,
          ((x1 - x0) / 100) * sw, ((y1 - y0) / 100) * sh,
          ox, y, OUT_W, h
        );
      }
      y += h + 8;
    });
    return c.toDataURL("image/png").split(",")[1];
  }, { siteUrl, figUrl, rois: ROIS[p.id] });
  writeFileSync(`tools/out/cmp-${p.id}.png`, Buffer.from(png, "base64"));
  console.log(`cmp-${p.id}.png ok (esquerda=site, direita=figma)`);
}
await browser.close();
