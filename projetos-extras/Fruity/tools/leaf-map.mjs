// Mede folhas em qualquer imagem (vídeo ou site) usando o RÓTULO da lata como
// âncora: detecta o blob claro central (rótulo) e os blobs verdes (folhas),
// e reporta as folhas normalizadas pelo rótulo (dx, dy, w em larguras de rótulo).
import { chromium } from "playwright";
import { readFileSync } from "fs";

const files = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const file of files) {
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

    const hsv = (i) => {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const s = mx === 0 ? 0 : (mx - mn) / mx;
      let h = 0;
      if (mx !== mn) {
        if (mx === g) h = 60 * (2 + (b - r) / (mx - mn));
        else if (mx === r) h = 60 * ((g - b) / (mx - mn));
        else h = 60 * (4 + (r - g) / (mx - mn));
      }
      if (h < 0) h += 360;
      return [h, s, mx / 255];
    };

    const blobsOf = (pred, minN) => {
      const mask = new Uint8Array(W * H);
      for (let p = 0; p < W * H; p++) if (pred(p * 4)) mask[p] = 1;
      const seen = new Uint8Array(W * H);
      const out = [];
      const qx = new Int32Array(W * H), qy = new Int32Array(W * H);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const p = y * W + x;
          if (!mask[p] || seen[p]) continue;
          let head = 0, tail = 0;
          qx[tail] = x; qy[tail] = y; tail++;
          seen[p] = 1;
          let n = 0, sx = 0, sy = 0, x0 = x, x1 = x, y0 = y, y1 = y;
          let sxx = 0, syy = 0, sxy = 0;
          const pts = [];
          while (head < tail) {
            const cx = qx[head], cy = qy[head]; head++;
            n++; sx += cx; sy += cy;
            pts.push(cx, cy);
            if (cx < x0) x0 = cx; if (cx > x1) x1 = cx;
            if (cy < y0) y0 = cy; if (cy > y1) y1 = cy;
            for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
              if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
              const np = ny * W + nx;
              if (mask[np] && !seen[np]) { seen[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
            }
          }
          if (n < minN) continue;
          const mcx = sx / n, mcy = sy / n;
          for (let k = 0; k < pts.length; k += 2) {
            const dx = pts[k] - mcx, dy = pts[k + 1] - mcy;
            sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
          }
          const ang = (0.5 * Math.atan2((2 * sxy) / n, (sxx - syy) / n) * 180) / Math.PI;
          out.push({ n, cx: mcx, cy: mcy, x0, y0, x1, y1, ang });
        }
      return out.sort((a, b) => b.n - a.n);
    };

    // rótulo: claro e pouco saturado, blob grande central
    const label = blobsOf((i) => {
      const [, s, v] = hsv(i);
      return v > 0.82 && s < 0.3;
    }, 3000).find(
      (b) =>
        b.cx > W * 0.3 && b.cx < W * 0.7 && b.cy > H * 0.2 && b.cy < H * 0.8 &&
        (b.x1 - b.x0) < W * 0.45
    );

    // folhas: verde saturado
    const leaves = blobsOf((i) => {
      const [h, s, v] = hsv(i);
      return h >= 75 && h <= 165 && s > 0.45 && v > 0.16 && v < 0.83;
    }, 300).slice(0, 12);

    return {
      W, H,
      label: label
        ? { cx: label.cx, cy: label.cy, w: label.x1 - label.x0 + 1, h: label.y1 - label.y0 + 1 }
        : null,
      leaves: leaves.map((b) => ({
        n: b.n, cx: b.cx, cy: b.cy,
        bw: b.x1 - b.x0 + 1, bh: b.y1 - b.y0 + 1, ang: +b.ang.toFixed(0),
      })),
    };
  }, { url });

  console.log(`\n=== ${file} (${res.W}x${res.H}) ===`);
  if (!res.label) {
    console.log("!! rótulo não encontrado");
    continue;
  }
  const L = res.label;
  console.log(
    `label: center=(${((L.cx / res.W) * 100).toFixed(1)}%, ${((L.cy / res.H) * 100).toFixed(1)}%) size=${L.w}x${L.h}`
  );
  for (const b of res.leaves) {
    const dx = (b.cx - L.cx) / L.w, dy = (b.cy - L.cy) / L.w;
    console.log(
      `leaf px=${b.n}\td=(${dx.toFixed(3)}, ${dy.toFixed(3)})\tbbox/labelW=(${(b.bw / L.w).toFixed(3)}, ${(b.bh / L.w).toFixed(3)})\tang=${b.ang}`
    );
  }
}
await browser.close();
