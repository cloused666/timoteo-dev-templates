// Screenshots dos 3 sabores em 1440x1024 (mesmo espaço dos frames do Figma).
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1024 } });
for (const f of [0, 1, 2]) {
  await page.goto(`http://localhost:5173/?f=${f}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `tools/out/site-f${f}.png` });
  console.log(`site-f${f}.png ok`);
}
await browser.close();
