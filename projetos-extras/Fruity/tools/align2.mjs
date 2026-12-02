// Alinha site × Figma pelo RÓTULO branco (blob claro central, com fechamento
// morfológico) e gera overlay + deltas numéricos das folhas em px do site.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

const JOBS = [
  { id: "pear", site: "tools/out/site-f0.png", fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 111136.png" },
  { id: "apple", site: "tools/out/site-f1.png", fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png" },
  { id: "exotic", site: "tools/out/site-f2.png", fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 104039.png" },
];

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const j of JOBS) {
  const figUrl = "data:image/png;base64," + readFileSync(j.fig).toString("base64");
  const siteUrl = "data:image/png;base64," + readFileSync(j.site).toString("base64");
  const out = await page.evaluate(async ({ figUrl, siteUrl }) => {
    const load = async (u) => {
      const im = new Image();
      im.src = u;
      await im.decode();
      return im;
    };
    const analyze = (im) => {
      const W = im.naturalWidth, H = im.naturalHeight;
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const ctx = c.getContext("2d");
      ctx.drawImage(im, 0, 0);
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
      // máscara do rótulo (claro, pouco saturado)
      let mask = new Uint8Array(W * H);
      for (let p = 0; p < W * H; p++) {
        const [, s, v] = hsv(p * 4);
        if (v > 0.84 && s < 0.26) mask[p] = 1;
      }
      // fechamento morfológico (dilata 6, erode 6) via passadas separáveis
      const pass = (src, r, val) => {
        const tmp = new Uint8Array(W * H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            let hit = 0;
            for (let k = -r; k <= r; k++) {
              const nx = x + k;
              if (nx >= 0 && nx < W && src[y * W + nx] === val) { hit = 1; break; }
            }
            tmp[y * W + x] = hit ? val : 1 - val;
          }
        const out2 = new Uint8Array(W * H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            let hit = 0;
            for (let k = -r; k <= r; k++) {
              const ny = y + k;
              if (ny >= 0 && ny < H && tmp[ny * W + x] === val) { hit = 1; break; }
            }
            out2[y * W + x] = hit ? val : 1 - val;
          }
        return out2;
      };
      mask = pass(mask, 6, 1); // dilate
      mask = pass(mask, 6, 0); // erode
      // maior blob central
      const seen = new Uint8Array(W * H);
      let best = null;
      const qx = new Int32Array(W * H), qy = new Int32Array(W * H);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const p = y * W + x;
          if (!mask[p] || seen[p]) continue;
          let head = 0, tail = 0, n = 0, x0 = x, x1 = x, y0 = y, y1 = y;
          qx[tail] = x; qy[tail] = y; tail++; seen[p] = 1;
          while (head < tail) {
            const ax = qx[head], ay = qy[head]; head++;
            n++;
            if (ax < x0) x0 = ax; if (ax > x1) x1 = ax;
            if (ay < y0) y0 = ay; if (ay > y1) y1 = ay;
            for (const [nx, ny] of [[ax+1,ay],[ax-1,ay],[ax,ay+1],[ax,ay-1]]) {
              if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
              const np = ny * W + nx;
              if (mask[np] && !seen[np]) { seen[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
            }
          }
          const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
          if (cx > W * 0.25 && cx < W * 0.75 && cy > H * 0.15 && cy < H * 0.85) {
            if (!best || n > best.n) best = { n, x0, x1, y0, y1 };
          }
        }
      // folhas
      const leaves = [];
      {
        const lm = new Uint8Array(W * H);
        for (let p = 0; p < W * H; p++) {
          const [h, s, v] = hsv(p * 4);
          if (h >= 75 && h <= 165 && s > 0.45 && v > 0.16 && v < 0.83) lm[p] = 1;
        }
        const seen2 = new Uint8Array(W * H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const p = y * W + x;
            if (!lm[p] || seen2[p]) continue;
            let head = 0, tail = 0, n = 0, sx = 0, sy = 0, x0 = x, x1 = x, y0 = y, y1 = y;
            qx[tail] = x; qy[tail] = y; tail++; seen2[p] = 1;
            while (head < tail) {
              const ax = qx[head], ay = qy[head]; head++;
              n++; sx += ax; sy += ay;
              if (ax < x0) x0 = ax; if (ax > x1) x1 = ax;
              if (ay < y0) y0 = ay; if (ay > y1) y1 = ay;
              for (const [nx, ny] of [[ax+1,ay],[ax-1,ay],[ax,ay+1],[ax,ay-1]]) {
                if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
                const np = ny * W + nx;
                if (lm[np] && !seen2[np]) { seen2[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
              }
            }
            if (n > 800) leaves.push({ n, cx: sx / n, cy: sy / n, bw: x1 - x0 + 1, bh: y1 - y0 + 1 });
          }
        leaves.sort((a, b) => b.n - a.n);
      }
      return { W, H, label: best, leaves: leaves.slice(0, 4) };
    };

    const fig = await load(figUrl);
    const site = await load(siteUrl);
    const A = analyze(fig);
    const B = analyze(site);
    if (!A.label || !B.label) return { err: "label não encontrado", A: !!A.label, B: !!B.label };

    const la = A.label, lb = B.label;
    const wa = la.x1 - la.x0 + 1, wb = lb.x1 - lb.x0 + 1;
    const ha = la.y1 - la.y0 + 1, hb = lb.y1 - lb.y0 + 1;
    const scale = wb / wa; // fig→site
    const cax = (la.x0 + la.x1) / 2, cay = (la.y0 + la.y1) / 2;
    const cbx = (lb.x0 + lb.x1) / 2, cby = (lb.y0 + lb.y1) / 2;
    const mapX = (x) => cbx + (x - cax) * scale;
    const mapY = (y) => cby + (y - cay) * scale;

    // overlay no espaço do site: janela em torno da lata do site
    const win = { x: 561 - 250, y: 194.4 - 160, w: 318 + 500, h: 582 + 330 };
    const OUT_W = 700;
    const s2 = OUT_W / win.w;
    const c = document.createElement("canvas");
    c.width = OUT_W;
    c.height = Math.round(win.h * s2);
    const ctx = c.getContext("2d");
    // figma mapeado
    ctx.drawImage(
      fig,
      (win.x - (cbx - cax * scale)) / scale, (win.y - (cby - cay * scale)) / scale,
      win.w / scale, win.h / scale,
      0, 0, OUT_W, c.height
    );
    ctx.globalAlpha = 0.5;
    ctx.drawImage(site, win.x, win.y, win.w, win.h, 0, 0, OUT_W, c.height);
    ctx.globalAlpha = 1;

    return {
      png: c.toDataURL("image/png").split(",")[1],
      labelFig: { w: wa, h: ha }, labelSite: { w: wb, h: hb }, scale,
      figLeaves: A.leaves.map((l) => ({
        n: l.n, x: +mapX(l.cx).toFixed(0), y: +mapY(l.cy).toFixed(0),
        bw: +(l.bw * scale).toFixed(0), bh: +(l.bh * scale).toFixed(0),
      })),
      siteLeaves: B.leaves.map((l) => ({ n: l.n, x: +l.cx.toFixed(0), y: +l.cy.toFixed(0), bw: l.bw, bh: l.bh })),
    };
  }, { figUrl, siteUrl });

  if (out.err) {
    console.log(`\n=== ${j.id}: ERRO ${out.err} (fig=${out.A} site=${out.B})`);
    continue;
  }
  writeFileSync(`tools/out/align2-${j.id}.png`, Buffer.from(out.png, "base64"));
  console.log(`\n=== ${j.id} === label fig=${out.labelFig.w}x${out.labelFig.h} site=${out.labelSite.w}x${out.labelSite.h} scale=${out.scale.toFixed(3)} (razões h: ${(out.labelSite.h / out.labelFig.h / out.scale).toFixed(3)})`);
  console.log("FIGMA (em px do site):");
  for (const l of out.figLeaves) console.log(`  leaf px=${l.n} center=(${l.x}, ${l.y}) bbox=${l.bw}x${l.bh}`);
  console.log("SITE:");
  for (const l of out.siteLeaves) console.log(`  leaf px=${l.n} center=(${l.x}, ${l.y}) bbox=${l.bw}x${l.bh}`);
}
await browser.close();
