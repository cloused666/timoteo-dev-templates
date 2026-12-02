import { chromium } from "playwright";
const b = await chromium.launch();
for (const [w, h] of [[414, 896], [600, 800], [820, 1180], [1024, 768], [1440, 1024]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto("http://localhost:5173/?f=1", { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `tools/out/fl-${w}x${h}.png` });
  await p.close();
  console.log(`${w}x${h} ok`);
}
await b.close();
