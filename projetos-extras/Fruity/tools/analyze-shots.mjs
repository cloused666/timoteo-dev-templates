// Detecta folhas (blobs verdes) nas capturas de tela do Figma do usuário,
// com orientação (eixo principal) e marca overlay para conferência.
import { chromium } from "playwright";
import { fileURLToPath } from "url";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import path from "path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(path.join(root, "tools", "out"), { recursive: true });

const shots = process.argv.slice(2).map((f, i) => ({ id: `arg${i}`, file: f }));
if (!shots.length)
  shots.push(
    { id: "shot-apple", file: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png" },
    { id: "shot-pear", file: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-06 231440.png" },
    { id: "shot-exotic", file: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-06 231402.png" },
  );

const browser = await chromium.launch();
const page = await browser.newPage();

for (const f of shots) {
  const url = "data:image/png;base64," + readFileSync(f.file).toString("base64");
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
      return h >= 75 && h <= 165 && s > 0.40 && g > 40 && mx < 220;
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
        if (n > 120) {
          const mcx = sx / n, mcy = sy / n;
          let sxx = 0, syy = 0, sxy = 0;
          for (let k = 0; k < pts.length; k += 2) {
            const dx = pts[k] - mcx, dy = pts[k + 1] - mcy;
            sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
          }
          sxx /= n; syy /= n; sxy /= n;
          // ângulo do eixo principal (graus, sentido horário a partir do eixo x, y p/ baixo)
          const ang = (0.5 * Math.atan2(2 * sxy, sxx - syy) * 180) / Math.PI;
          const tr = sxx + syy, det = sxx * syy - sxy * sxy;
          const l1 = tr / 2 + Math.sqrt(Math.max(0, (tr * tr) / 4 - det));
          const l2 = tr / 2 - Math.sqrt(Math.max(0, (tr * tr) / 4 - det));
          const elong = l2 > 0 ? Math.sqrt(l1 / l2) : 99;
          blobs.push({ n, cx: mcx, cy: mcy, x0, y0, x1, y1, ang, elong });
        }
      }
    blobs.sort((a, b) => b.n - a.n);
    const top = blobs.slice(0, 20);

    ctx.strokeStyle = "red";
    ctx.fillStyle = "red";
    ctx.lineWidth = 2;
    ctx.font = "bold 16px sans-serif";
    top.forEach((b, i) => {
      ctx.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
      ctx.fillText(String(i), b.x0, b.y0 - 3);
    });
    return {
      png: c.toDataURL("image/png").split(",")[1],
      W, H,
      blobs: top.map((b, i) => ({
        i, n: b.n,
        cx: +((b.cx / W) * 100).toFixed(1), cy: +((b.cy / H) * 100).toFixed(1),
        pxw: b.x1 - b.x0 + 1, pxh: b.y1 - b.y0 + 1,
        ang: +b.ang.toFixed(0), elong: +b.elong.toFixed(2),
      })),
    };
  }, { url });

  writeFileSync(path.join(root, "tools", "out", `${f.id}-mark.png`), Buffer.from(out.png, "base64"));
  console.log(`\n=== ${f.id} (${out.W}x${out.H}) ===`);
  for (const b of out.blobs)
    console.log(`#${b.i}\tpx=${b.n}\tcenter=(${b.cx}%, ${b.cy}%)\tbboxPx=${b.pxw}x${b.pxh}\tang=${b.ang}\telong=${b.elong}`);
}

await browser.close();
