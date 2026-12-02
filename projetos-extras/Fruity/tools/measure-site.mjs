// Mede folhas nos screenshots do site (mesmo detector estrito dos frames).
import { chromium } from "playwright";
import { readFileSync } from "fs";

const files = [
  ["site-pear", "tools/out/site-f0.png"],
  ["site-apple", "tools/out/site-f1.png"],
  ["site-exotic", "tools/out/site-f2.png"],
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [id, file] of files) {
  const url = "data:image/png;base64," + readFileSync(file).toString("base64");
  const res = await page.evaluate(async ({ url }) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const W = img.naturalWidth, H = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, W, H).data;
    const isLeaf = (i) => {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx === 0) return false;
      const s = (mx - mn) / mx;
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
    for (let p = 0; p < W * H; p++) if (isLeaf(p * 4)) mask[p] = 1;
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
          for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            const np = ny * W + nx;
            if (mask[np] && !seen[np]) { seen[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
          }
        }
        if (n > 800) blobs.push({ n, cx: sx / n, cy: sy / n, x0, y0, x1, y1 });
      }
    blobs.sort((a, b) => b.n - a.n);
    return {
      W, H,
      blobs: blobs.slice(0, 8).map((b) => ({
        n: b.n,
        cx: +((b.cx / W) * 100).toFixed(1), cy: +((b.cy / H) * 100).toFixed(1),
        w: Math.round(((b.x1 - b.x0 + 1) / W) * 1440),
        h: Math.round(((b.y1 - b.y0 + 1) / W) * 1440),
      })),
    };
  }, { url });
  console.log(`\n=== ${id} ===`);
  for (const b of res.blobs) console.log(`px=${b.n}\tcenter=(${b.cx}%, ${b.cy}%)\tbbox1440=${b.w}x${b.h}`);
}
await browser.close();
