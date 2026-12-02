// Extrai a folha da captura do Figma (fundo rosa) com alpha suave e cor
// desmisturada, derotaciona -6° p/ casar com a orientação do sprite antigo.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

// captura do Figma zoomada — orientação de repouso correta; o lado do talo
// (mordido pela lata) fica sempre enfiado na lata, então o corte não aparece
const SRC = "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png";
const RECT = [30, 40, 240, 200]; // folha TL da maçã
const DEROT = 0; // sprite = orientação de repouso do Figma

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const url = "data:image/png;base64," + readFileSync(SRC).toString("base64");

const png = await page.evaluate(async ({ url, RECT, DEROT }) => {
  const img = new Image();
  img.src = url;
  await img.decode();
  const [x0, y0, x1, y1] = RECT;
  const w = x1 - x0, h = y1 - y0;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, x0, y0, w, h, 0, 0, w, h);
  const im = ctx.getImageData(0, 0, w, h);
  const d = im.data;

  // fundo: mediana das bordas do recorte (rosa)
  const bs = [];
  for (let x = 0; x < w; x++) for (const y of [0, 1, h - 2, h - 1]) {
    const i = (y * w + x) * 4;
    bs.push([d[i], d[i + 1], d[i + 2]]);
  }
  bs.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
  const bg = bs[Math.floor(bs.length / 2)];

  // alpha por distância do fundo; verde = opaco
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const dist = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
    let a = Math.min(1, Math.max(0, (dist - 18) / 70));
    // corta qualquer coisa rosada/avermelhada (fundo, lata, fruta): r >~ g
    if (r > g * 1.1) a = 0;
    if (a > 0 && a < 1) {
      // desmistura: tira a contribuição do fundo da cor da borda
      d[i] = Math.max(0, Math.min(255, (r - (1 - a) * bg[0]) / a));
      d[i + 1] = Math.max(0, Math.min(255, (g - (1 - a) * bg[1]) / a));
      d[i + 2] = Math.max(0, Math.min(255, (b - (1 - a) * bg[2]) / a));
    }
    d[i + 3] = Math.round(a * 255);
  }
  // mantém só o maior componente conectado (a folha), remove ilhas
  {
    const seen = new Int32Array(w * h).fill(-1);
    const comps = [];
    const qx = new Int32Array(w * h), qy = new Int32Array(w * h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const p = y * w + x;
        if (d[p * 4 + 3] === 0 || seen[p] >= 0) continue;
        const id = comps.length;
        let head = 0, tail = 0, n = 0;
        qx[tail] = x; qy[tail] = y; tail++;
        seen[p] = id;
        while (head < tail) {
          const cx = qx[head], cy = qy[head]; head++;
          n++;
          for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const np = ny * w + nx;
            if (d[np * 4 + 3] > 0 && seen[np] < 0) { seen[np] = id; qx[tail] = nx; qy[tail] = ny; tail++; }
          }
        }
        comps.push(n);
      }
    const best = comps.indexOf(Math.max(...comps));
    for (let p = 0; p < w * h; p++) if (seen[p] !== best) d[p * 4 + 3] = 0;
  }
  ctx.putImageData(im, 0, 0);

  // derotaciona e recorta justo
  const c2 = document.createElement("canvas");
  const diag = Math.ceil(Math.hypot(w, h));
  c2.width = diag; c2.height = diag;
  const ctx2 = c2.getContext("2d");
  ctx2.translate(diag / 2, diag / 2);
  ctx2.rotate((DEROT * Math.PI) / 180);
  ctx2.drawImage(c, -w / 2, -h / 2);
  const d2 = ctx2.getImageData(0, 0, diag, diag).data;
  let mx0 = diag, my0 = diag, mx1 = 0, my1 = 0;
  for (let y = 0; y < diag; y++)
    for (let x = 0; x < diag; x++)
      if (d2[(y * diag + x) * 4 + 3] > 8) {
        if (x < mx0) mx0 = x; if (x > mx1) mx1 = x;
        if (y < my0) my0 = y; if (y > my1) my1 = y;
      }
  const c3 = document.createElement("canvas");
  c3.width = mx1 - mx0 + 3; c3.height = my1 - my0 + 3;
  c3.getContext("2d").drawImage(c2, mx0 - 1, my0 - 1, c3.width, c3.height, 0, 0, c3.width, c3.height);
  return { png: c3.toDataURL("image/png").split(",")[1], w: c3.width, h: c3.height };
}, { url, RECT, DEROT });

writeFileSync("tools/out/leaf-new.png", Buffer.from(png.png, "base64"));
console.log(`ok tools/out/leaf-new.png ${png.w}x${png.h}`);
await browser.close();
