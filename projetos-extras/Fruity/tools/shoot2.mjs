// Screenshots em duas proporções: 1440x1024 (referência) e 1536x730 (larga).
import { chromium } from "playwright";

const browser = await chromium.launch();
for (const vp of [{ w: 1440, h: 1024, tag: "" }, { w: 1536, h: 730, tag: "-wide" }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
  for (const f of [0, 1, 2]) {
    await page.goto(`http://localhost:5173/?f=${f}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `tools/out/site-f${f}${vp.tag}.png` });
    console.log(`site-f${f}${vp.tag}.png ok`);
  }
  await page.close();
}
await browser.close();
