// Remenda a mordida do leaf.png: extrai a folha BR completa (frente da lata)
// da captura 100129, espelha para a orientação natural, alinha por bbox e
// preenche só onde falta alpha no sprite atual.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const SHOT = "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png";
const CUR = "public/figma/leaf.png";

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const shotUrl = "data:image/png;base64," + readFileSync(SHOT).toString("base64");
const curUrl = "data:image/png;base64," + readFileSync(CUR).toString("base64");

const out = await page.evaluate(async ({ shotUrl, curUrl }) => {
  const load = async (u) => {
    const im = new Image();
    im.src = u;
    await im.decode();
    return im;
  };
  const shot = await load(shotUrl);
  const cur = await load(curUrl);

  // --- extrai folha BR completa (região [505,645]-[643,785]) ---
  const RX = 505, RY = 645, RW = 138, RH = 140;
  const c = document.createElement("canvas");
  c.width = RW; c.height = RH;
  const ctx = c.getContext("2d");
  ctx.drawImage(shot, RX, RY, RW, RH, 0, 0, RW, RH);
  const im = ctx.getImageData(0, 0, RW, RH);
  const d = im.data;
  for (let p = 0; p < RW * RH; p++) {
    const i = p * 4;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    // mantém só verde-folha; corta vermelho/rosa/sombra (r >= g) e azulados
    const green = g > r * 1.02 && g > b * 1.05 && g > 50;
    d[i + 3] = green ? 255 : 0;
  }
  // suaviza borda: alpha média 3x3
  const a0 = new Uint8Array(RW * RH);
  for (let p = 0; p < RW * RH; p++) a0[p] = d[p * 4 + 3];
  for (let y = 1; y < RH - 1; y++)
    for (let x = 1; x < RW - 1; x++) {
      let s = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += a0[(y + dy) * RW + x + dx];
      d[(y * RW + x) * 4 + 3] = s / 9;
    }
  // maior componente
  {
    const seen = new Int32Array(RW * RH).fill(-1);
    const comps = [];
    const qx = new Int32Array(RW * RH), qy = new Int32Array(RW * RH);
    for (let y = 0; y < RH; y++)
      for (let x = 0; x < RW; x++) {
        const p = y * RW + x;
        if (d[p * 4 + 3] < 40 || seen[p] >= 0) continue;
        const id = comps.length;
        let head = 0, tail = 0, n = 0;
        qx[tail] = x; qy[tail] = y; tail++; seen[p] = id;
        while (head < tail) {
          const cx = qx[head], cy = qy[head]; head++; n++;
          for (const [nx, ny] of [[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]]) {
            if (nx < 0 || ny < 0 || nx >= RW || ny >= RH) continue;
            const np = ny * RW + nx;
            if (d[np * 4 + 3] >= 40 && seen[np] < 0) { seen[np] = id; qx[tail] = nx; qy[tail] = ny; tail++; }
          }
        }
        comps.push(n);
      }
    const best = comps.indexOf(Math.max(...comps));
    for (let p = 0; p < RW * RH; p++) if (seen[p] !== best) d[p * 4 + 3] = 0;
  }
  ctx.putImageData(im, 0, 0);
  // bbox da folha BR
  let bx0 = RW, by0 = RH, bx1 = 0, by1 = 0;
  for (let y = 0; y < RH; y++)
    for (let x = 0; x < RW; x++)
      if (d[(y * RW + x) * 4 + 3] > 40) {
        if (x < bx0) bx0 = x; if (x > bx1) bx1 = x;
        if (y < by0) by0 = y; if (y > by1) by1 = y;
      }
  const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1;

  // --- espelha e escala para o bbox do sprite atual, compõe por baixo ---
  const CW = cur.naturalWidth, CH = cur.naturalHeight;
  const base = document.createElement("canvas");
  base.width = CW; base.height = CH;
  const bctx = base.getContext("2d");
  // patch primeiro (fica por baixo)
  bctx.save();
  bctx.translate(CW, 0);
  bctx.scale(-1, 1); // espelha p/ orientação natural (bico à esquerda)
  bctx.drawImage(c, bx0, by0, bw, bh, 0, 0, CW, CH);
  bctx.restore();
  // sprite atual por cima (mantém nitidez onde existe)
  bctx.drawImage(cur, 0, 0);
  return base.toDataURL("image/png").split(",")[1];
}, { shotUrl, curUrl });

writeFileSync("public/figma/leaf.png", Buffer.from(out, "base64"));
console.log("ok public/figma/leaf.png remendada");
await browser.close();
