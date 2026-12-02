// Mede folhas com âncoras robustas:
//  - "button": blob branco do Shop Taste (base central)
//  - "can": blob roxo da lata (exotic)
// Uso: node tools/leaf-map2.mjs button img1 img2 ... | can img1 ...
import { chromium } from "playwright";
import { readFileSync } from "fs";

const [mode, ...files] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const file of files) {
  const url = "data:image/png;base64," + readFileSync(file).toString("base64");
  const res = await page.evaluate(async ({ url, mode }) => {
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
          out.push({ n, cx: mcx, cy: mcy, x0, y0, x1, y1, ang, fill: n / ((x1-x0+1)*(y1-y0+1)) });
        }
      return out.sort((a, b) => b.n - a.n);
    };

    let anchor = null;
    if (mode === "button") {
      // branco quase puro, metade inferior, central, formato pílula (fill alto)
      anchor = blobsOf((i) => {
        const [, s, v] = hsv(i);
        return v > 0.93 && s < 0.08;
      }, 1500).find(
        (b) => b.cy > H * 0.7 && b.cx > W * 0.3 && b.cx < W * 0.7 && b.fill > 0.7 &&
          (b.x1 - b.x0) / (b.y1 - b.y0) > 2
      );
    } else if (mode === "redcan") {
      // lata vermelha da maçã: matiz quente saturada, blob central gigante
      anchor = blobsOf((i) => {
        const [h, s, v] = hsv(i);
        return (h >= 335 || h <= 25) && s > 0.42 && v > 0.35;
      }, 20000).find((b) => b.cx > W * 0.2 && b.cx < W * 0.8);
    } else {
      // lata roxa: matiz 220-280 saturada
      anchor = blobsOf((i) => {
        const [h, s, v] = hsv(i);
        return h >= 215 && h <= 285 && s > 0.33 && v > 0.35;
      }, 20000).find((b) => b.cx > W * 0.25 && b.cx < W * 0.75);
    }

    const leaves = blobsOf((i) => {
      const [h, s, v] = hsv(i);
      return h >= 75 && h <= 165 && s > 0.45 && v > 0.16 && v < 0.83;
    }, 900).slice(0, 8);

    return {
      W, H,
      anchor: anchor
        ? { cx: anchor.cx, cy: anchor.cy, w: anchor.x1 - anchor.x0 + 1, h: anchor.y1 - anchor.y0 + 1,
            x0: anchor.x0, y0: anchor.y0 }
        : null,
      leaves: leaves.map((b) => ({
        n: b.n, cx: b.cx, cy: b.cy, bw: b.x1 - b.x0 + 1, bh: b.y1 - b.y0 + 1, ang: +b.ang.toFixed(0),
      })),
    };
  }, { url, mode });

  console.log(`\n=== ${file} (${res.W}x${res.H}) ===`);
  if (!res.anchor) {
    console.log("!! âncora não encontrada");
    continue;
  }
  const A = res.anchor;
  console.log(`anchor(${mode}): center=(${A.cx.toFixed(0)}, ${A.cy.toFixed(0)}) px, size=${A.w}x${A.h}`);
  for (const b of res.leaves) {
    console.log(
      `leaf px=${b.n}\tcenterPx=(${b.cx.toFixed(0)}, ${b.cy.toFixed(0)})\td/anchorW=(${((b.cx - A.cx) / A.w).toFixed(3)}, ${((b.cy - A.cy) / A.w).toFixed(3)})\tbbox/anchorW=(${(b.bw / A.w).toFixed(3)}, ${(b.bh / A.w).toFixed(3)})\tang=${b.ang}`
    );
  }
}
await browser.close();
