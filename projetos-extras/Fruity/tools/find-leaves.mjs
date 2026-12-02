// Detecta folhas verdes nos frames do Figma via color-key + connected components.
// Uso: node tools/find-leaves.mjs
import { chromium } from "playwright";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";
import path from "path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frames = [
  { id: "pear", file: "ref/figma/frame-pear.png" },
  { id: "apple", file: "ref/figma/frame-apple.png" },
  { id: "exotic", file: "ref/figma/frame-exotic.png" },
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const f of frames) {
  const url =
    "data:image/png;base64," + readFileSync(path.join(root, f.file)).toString("base64");
  const result = await page.evaluate(async ({ url, id }) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const W = img.naturalWidth, H = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, W, H).data;

    // folha = verde saturado e relativamente escuro (funciona nos 3 fundos:
    // rosa, roxo e verde-claro amarelado #c9e78a)
    const isLeaf = (i) => {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx === 0) return false;
      const s = (mx - mn) / mx;
      // matiz aproximada
      let h = 0;
      if (mx !== mn) {
        if (mx === g) h = 60 * (2 + (b - r) / (mx - mn));
        else if (mx === r) h = 60 * ((g - b) / (mx - mn));
        else h = 60 * (4 + (r - g) / (mx - mn));
      }
      if (h < 0) h += 360;
      return h >= 75 && h <= 165 && s > 0.45 && g > 40 && mx < 210;
    };

    const mask = new Uint8Array(W * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        if (isLeaf(i)) mask[y * W + x] = 1;
      }

    // connected components (4-conn, BFS iterativo)
    const seen = new Uint8Array(W * H);
    const blobs = [];
    const qx = new Int32Array(W * H), qy = new Int32Array(W * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const p = y * W + x;
        if (!mask[p] || seen[p]) continue;
        let head = 0, tail = 0;
        qx[tail] = x; qy[tail] = y; tail++;
        seen[p] = 1;
        let n = 0, sx = 0, sy = 0, x0 = x, x1 = x, y0 = y, y1 = y;
        while (head < tail) {
          const cx = qx[head], cy = qy[head]; head++;
          n++; sx += cx; sy += cy;
          if (cx < x0) x0 = cx; if (cx > x1) x1 = cx;
          if (cy < y0) y0 = cy; if (cy > y1) y1 = cy;
          const nb = [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]];
          for (const [nx, ny] of nb) {
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            const np = ny * W + nx;
            if (mask[np] && !seen[np]) { seen[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
          }
        }
        if (n > 150) blobs.push({ n, cx: sx / n, cy: sy / n, x0, y0, x1, y1 });
      }
    blobs.sort((a, b) => b.n - a.n);
    return { id, W, H, blobs: blobs.slice(0, 25) };
  }, { url, id: f.id });

  console.log(`\n=== ${result.id} (${result.W}x${result.H}) ===`);
  for (const b of result.blobs) {
    const pctX = (b.cx / result.W) * 100, pctY = (b.cy / result.H) * 100;
    const w1440 = ((b.x1 - b.x0 + 1) / result.W) * 1440;
    const h1440 = ((b.y1 - b.y0 + 1) / result.W) * 1440;
    console.log(
      `px=${b.n}\tcenter=(${pctX.toFixed(1)}%, ${pctY.toFixed(1)}%)\tbbox1440=${w1440.toFixed(0)}x${h1440.toFixed(0)}\trect=[${b.x0},${b.y0} - ${b.x1},${b.y1}]`
    );
  }
}

await browser.close();
