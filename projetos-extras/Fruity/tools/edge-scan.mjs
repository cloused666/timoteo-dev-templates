// Mede a lata por varredura de bordas (centro → fora) e reporta as folhas
// relativas à lata: dx = (cx-canCx)/canW, dy = (cy-canTop)/canH.
// Uso: node tools/edge-scan.mjs <apple|pear|exotic> img1 [img2...]
import { chromium } from "playwright";
import { readFileSync } from "fs";

const [flavor, ...files] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const file of files) {
  const url = "data:image/png;base64," + readFileSync(file).toString("base64");
  const res = await page.evaluate(async ({ url, flavor }) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const W = img.naturalWidth, H = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, W, H).data;

    const hsv = (x, y) => {
      const i = (y * W + x) * 4;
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
    // lata = tudo que não é fundo (janela h/s por sabor), sombra ou folha
    const BG = {
      apple: { h0: 325, h1: 355, s0: 0.15, s1: 0.55 },
      pear: { h0: 60, h1: 95, s0: 0.25, s1: 0.6 },
      exotic: { h0: 225, h1: 255, s0: 0.12, s1: 0.33 },
    }[flavor];
    const canLike = (x, y) => {
      const [h, s, v] = hsv(x, y);
      if (v < 0.25) return false; // muito escuro
      if (s < 0.18 && v < 0.78) return false; // sombra cinza
      if (h >= 75 && h <= 165 && s > 0.45 && v < 0.83) return false; // folha
      const inH = BG.h0 <= BG.h1 ? h >= BG.h0 && h <= BG.h1 : h >= BG.h0 || h <= BG.h1;
      if (inH && s >= BG.s0 && s <= BG.s1) return false; // fundo
      return true;
    };

    // perfis de densidade: colunas/linhas com muitos pixels "de lata"
    const colCnt = new Int32Array(W);
    for (let x = 0; x < W; x++)
      for (let y = 0; y < H; y++) if (canLike(x, y)) colCnt[x]++;
    const colMax = Math.max(...colCnt);
    const colThr = colMax * 0.5;
    // faixa contígua em torno do máximo
    let xm = colCnt.indexOf(colMax);
    let x0 = xm, x1 = xm;
    while (x0 > 0 && colCnt[x0 - 1] > colThr) x0--;
    while (x1 < W - 1 && colCnt[x1 + 1] > colThr) x1++;
    const canW = x1 - x0 + 1;
    // fundo da lata: última linha larga (o topo é poluído pela palavra gigante)
    const rowCnt = new Int32Array(H);
    for (let y = 0; y < H; y++)
      for (let x = x0; x <= x1; x++) if (canLike(x, y)) rowCnt[y]++;
    let yb = H - 1;
    for (let y = H - 1; y >= 2; y--)
      if (rowCnt[y] > canW * 0.7 && rowCnt[y - 1] > canW * 0.7 && rowCnt[y - 2] > canW * 0.7) { yb = y; break; }
    const canH = (canW * 582) / 318;
    const yt = yb - canH;

    // folhas: blobs verdes estritos
    const mask = new Uint8Array(W * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const [h, s, v] = hsv(x, y);
        if (h >= 75 && h <= 165 && s > 0.45 && v > 0.16 && v < 0.83) mask[y * W + x] = 1;
      }
    const seen = new Uint8Array(W * H);
    const blobs = [];
    const qx = new Int32Array(W * H), qy = new Int32Array(W * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const p = y * W + x;
        if (!mask[p] || seen[p]) continue;
        let head = 0, tail = 0, n = 0, sx = 0, sy = 0, bx0 = x, bx1 = x, by0 = y, by1 = y;
        qx[tail] = x; qy[tail] = y; tail++; seen[p] = 1;
        while (head < tail) {
          const ax = qx[head], ay = qy[head]; head++;
          n++; sx += ax; sy += ay;
          if (ax < bx0) bx0 = ax; if (ax > bx1) bx1 = ax;
          if (ay < by0) by0 = ay; if (ay > by1) by1 = ay;
          for (const [nx, ny] of [[ax+1,ay],[ax-1,ay],[ax,ay+1],[ax,ay-1]]) {
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            const np = ny * W + nx;
            if (mask[np] && !seen[np]) { seen[np] = 1; qx[tail] = nx; qy[tail] = ny; tail++; }
          }
        }
        if (n > (canW * canW) / 240) blobs.push({ n, cx: sx / n, cy: sy / n, bw: bx1 - bx0 + 1, bh: by1 - by0 + 1 });
      }
    blobs.sort((a, b) => b.n - a.n);
    return { W, H, x0, x1, yt, canW, canH, blobs: blobs.slice(0, 6) };
  }, { url, flavor });

  console.log(`\n=== ${file} ===`);
  console.log(`can: x[${res.x0}..${res.x1}] top=${res.yt} w=${res.canW} h=${res.canH.toFixed(0)}`);
  const ccx = (res.x0 + res.x1) / 2;
  for (const b of res.blobs) {
    const dx = (b.cx - ccx) / res.canW, dy = (b.cy - res.yt) / res.canH;
    console.log(
      `leaf px=${b.n}\td=(${dx.toFixed(3)}, ${dy.toFixed(3)})\tbbox/canW=(${(b.bw / res.canW).toFixed(3)}, ${(b.bh / res.canW).toFixed(3)})`
    );
  }
}
await browser.close();
