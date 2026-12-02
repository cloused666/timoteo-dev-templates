// Remove cacos soltos de um sprite PNG: mantém só o maior componente
// conectado do alpha (com dilatação de 3px para não perder partes finas
// como talos). Uso: node tools/clean-sprite.mjs <arquivo> [--apply]
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const [file, applyFlag] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();
const url = "data:image/png;base64," + readFileSync(file).toString("base64");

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

  // máscara alpha>8 dilatada 3px (une partes quase encostadas, ex. talo)
  const a = new Uint8Array(W * H);
  for (let p = 0; p < W * H; p++) if (d[p * 4 + 3] > 8) a[p] = 1;
  const dil = new Uint8Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (!a[y * W + x]) continue;
      for (let dy = -3; dy <= 3; dy++)
        for (let dx = -3; dx <= 3; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H) dil[ny * W + nx] = 1;
        }
    }
  // componentes na máscara dilatada
  const seen = new Int32Array(W * H).fill(-1);
  const sizes = [];
  const qx = new Int32Array(W * H), qy = new Int32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const p = y * W + x;
      if (!dil[p] || seen[p] >= 0) continue;
      const idc = sizes.length;
      let head = 0, tail = 0, n = 0;
      qx[tail] = x; qy[tail] = y; tail++; seen[p] = idc;
      while (head < tail) {
        const cx = qx[head], cy = qy[head]; head++;
        if (a[cy * W + cx]) n++; // conta só pixels reais
        for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const np = ny * W + nx;
          if (dil[np] && seen[np] < 0) { seen[np] = idc; qx[tail] = nx; qy[tail] = ny; tail++; }
        }
      }
      sizes.push(n);
    }
  const best = sizes.indexOf(Math.max(...sizes));
  let removed = 0;
  for (let p = 0; p < W * H; p++)
    if (a[p] && seen[p] !== best) { d[p * 4 + 3] = 0; removed++; }
  ctx.putImageData(id, 0, 0);

  // preview 2x em fundo verde
  const pr = document.createElement("canvas");
  pr.width = W; pr.height = H;
  const px = pr.getContext("2d");
  px.fillStyle = "#c9e78a";
  px.fillRect(0, 0, W, H);
  px.drawImage(c, 0, 0);
  return {
    comps: sizes.length, removed,
    clean: c.toDataURL("image/png").split(",")[1],
    prev: pr.toDataURL("image/png").split(",")[1],
  };
}, { url });

console.log(`${file}: ${out.comps} componentes, ${out.removed}px removidos`);
writeFileSync("tools/out/sprite-clean-preview.png", Buffer.from(out.prev, "base64"));
if (applyFlag === "--apply" && out.removed > 0) {
  writeFileSync(file, Buffer.from(out.clean, "base64"));
  console.log("aplicado em", file);
}
await browser.close();
