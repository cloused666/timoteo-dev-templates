// Compara site Ã— captura do Figma alinhando pela LATA:
// gera lado a lado + sobreposiÃ§Ã£o (site 55% por cima do figma).
// Janela: 0.8*canW de margem Ã  esquerda/direita, de -0.5*canW acima do topo
// atÃ© 2.05*canW abaixo.
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";

// medidas da lata: site (1440x1024) fixas; capturas medidas na grade
const SITE_CAN = { left: 561, top: 194.4, w: 318 };
// can = caixa 318x582 do layer (igual ao .canWrap do site), medida na captura
// 182427 pela seleÃ§Ã£o do Figma; nas outras, derivada das bordas visÃ­veis
// (inset esq 25.2 / topo 20.6 px de site na foto da lata)
const JOBS = [
  {
    id: "pear",
    site: "tools/out/site-f0.png",
    fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-06 182427.png",
    can: { left: 123, top: 97, w: 278 },
  },
  {
    id: "apple",
    site: "tools/out/site-f1.png",
    fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 100129.png",
    can: { left: 134, top: 130, w: 333 },
  },
  {
    id: "exotic",
    site: "tools/out/site-f2.png",
    fig: "C:/Users/guilh/OneDrive/Imagens/Screenshots/Captura de tela 2026-07-07 104039.png",
    can: { left: 237, top: 210, w: 312 },
  },
];

const OUT_W = 560; // largura de cada painel

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const j of JOBS) {
  const figUrl = "data:image/png;base64," + readFileSync(j.fig).toString("base64");
  const siteUrl = "data:image/png;base64," + readFileSync(j.site).toString("base64");
  const png = await page.evaluate(async ({ figUrl, siteUrl, figCan, siteCan, OUT_W }) => {
    const load = async (u) => {
      const im = new Image();
      im.src = u;
      await im.decode();
      return im;
    };
    const fig = await load(figUrl);
    const site = await load(siteUrl);
    // janela relativa Ã  lata
    const win = { x: -0.8, y: -0.5, w: 2.6, h: 2.55 }; // em unidades de canW
    const rect = (can) => ({
      x: can.left + win.x * can.w,
      y: can.top + win.y * can.w,
      w: win.w * can.w,
      h: win.h * can.w,
    });
    const rf = rect(figCan), rs = rect(siteCan);
    const OUT_H = Math.round((win.h / win.w) * OUT_W);
    // anaglifo: FIGMA = vermelho, SITE = verde; amarelo onde alinha
    const gray = (im, r) => {
      const t = document.createElement("canvas");
      t.width = OUT_W; t.height = OUT_H;
      const tx = t.getContext("2d");
      tx.drawImage(im, r.x, r.y, r.w, r.h, 0, 0, OUT_W, OUT_H);
      const id = tx.getImageData(0, 0, OUT_W, OUT_H);
      for (let i = 0; i < id.data.length; i += 4) {
        const g = 255 - (id.data[i] * 0.3 + id.data[i + 1] * 0.5 + id.data[i + 2] * 0.2);
        id.data[i] = g; id.data[i + 1] = g; id.data[i + 2] = g;
      }
      tx.putImageData(id, 0, 0);
      return t;
    };
    const gf = gray(fig, rf), gs = gray(site, rs);
    const c = document.createElement("canvas");
    c.width = OUT_W; c.height = OUT_H;
    const ctx = c.getContext("2d");
    const idf = gf.getContext("2d").getImageData(0, 0, OUT_W, OUT_H).data;
    const ids = gs.getContext("2d").getImageData(0, 0, OUT_W, OUT_H).data;
    const out = ctx.createImageData(OUT_W, OUT_H);
    for (let i = 0; i < out.data.length; i += 4) {
      out.data[i] = idf[i]; // R = figma (invertido)
      out.data[i + 1] = ids[i]; // G = site
      out.data[i + 2] = 0;
      out.data[i + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    return c.toDataURL("image/png").split(",")[1];
  }, { figUrl, siteUrl, figCan: j.can, siteCan: SITE_CAN, OUT_W });
  writeFileSync(`tools/out/align-${j.id}.png`, Buffer.from(png, "base64"));
  console.log(`ok tools/out/align-${j.id}.png (overlay figma+site)`);
}
await browser.close();
