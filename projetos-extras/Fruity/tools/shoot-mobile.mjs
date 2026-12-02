// Screenshots responsivos: celular retrato + desktop (regressão).
import { chromium } from "playwright";

const browser = await chromium.launch();
const VPS = [
  { w: 390, h: 844, tag: "m390" },
  { w: 360, h: 740, tag: "m360" },
  { w: 1440, h: 1024, tag: "d1440" },
  { w: 1536, h: 730, tag: "dwide" },
];
for (const vp of VPS) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
  for (const f of [0, 1, 2]) {
    await page.goto(`http://localhost:5173/?f=${f}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `tools/out/r-${vp.tag}-f${f}.png` });
  }
  await page.close();
  console.log(`${vp.tag} ok`);
}
await browser.close();
