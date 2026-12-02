// Gera overlays de debug: caixas vermelhas nos blobs verdes detectados (limiar frouxo).
import { chromium } from "playwright";
import { fileURLToPath } from "url";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import path from "path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(path.join(root, "tools", "out"), { recursive: true });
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
  const out = await page.evaluate(async ({ url }) => {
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
      // limiar frouxo p/ pegar folhas desfocadas
      return h >= 70 && h <= 170 && s > 0.28 && g > 35 && mx < 235;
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
        if (n > 250) blobs.push({ n, cx: sx / n, cy: sy / n, x0, y0, x1, y1 });
      }
    blobs.sort((a, b) => b.n - a.n);
    const top = blobs.slice(0, 30);

    ctx.strokeStyle = "red";
    ctx.fillStyle = "red";
    ctx.lineWidth = 3;
    ctx.font = "bold 24px sans-serif";
    top.forEach((b, i) => {
      ctx.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
      ctx.fillText(String(i), b.x0, b.y0 - 4);
    });
    return {
      png: c.toDataURL("image/png").split(",")[1],
      blobs: top.map((b, i) => ({
        i, n: b.n,
        cx: +((b.cx / W) * 100).toFixed(1), cy: +((b.cy / H) * 100).toFixed(1),
        w: Math.round(((b.x1 - b.x0 + 1) / W) * 1440),
        h: Math.round(((b.y1 - b.y0 + 1) / W) * 1440),
      })),
      W, H,
    };
  }, { url });

  writeFileSync(path.join(root, "tools", "out", `mark-${f.id}.png`), Buffer.from(out.png, "base64"));
  console.log(`\n=== ${f.id} (${out.W}x${out.H}) ===`);
  for (const b of out.blobs)
    console.log(`#${b.i}\tpx=${b.n}\tcenter=(${b.cx}%, ${b.cy}%)\tbbox1440=${b.w}x${b.h}`);
}

await browser.close();
