import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const axePath = readFileSync(new URL("../node_modules/axe-core/axe.min.js", import.meta.url));
const b = await chromium.launch();
let total = 0;

for (const path of ["/", "/privacy", "/terms"]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:3116${path}`, { waitUntil: "networkidle" });
  // GSAP fades content in; auditing mid-animation reports phantom contrast
  // failures. Scroll through so every Reveal has fired, then let it settle.
  await p.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
  });
  await p.waitForTimeout(2000);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.addScriptTag({ content: axePath.toString() });
  const results = await p.evaluate(async () =>
    // @ts-expect-error injected global
    await window.axe.run(document, { resultTypes: ["violations"] }));
  console.log(`\n${path}: ${results.violations.length} violations`);
  for (const v of results.violations) {
    total++;
    console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
    v.nodes.slice(0, 2).forEach((n) => console.log(`      ${n.target.join(" ")}`));
  }

  // Open the dialog and audit it too.
  if (path === "/") {
    await p.locator('[data-signup-trigger="hero"]').click();
    await p.waitForTimeout(500);
    await p.addScriptTag({ content: axePath.toString() });
    const dlg = await p.evaluate(async () =>
      await window.axe.run(document, { resultTypes: ["violations"] }));
    console.log(`  dialog open: ${dlg.violations.length} violations`);
    dlg.violations.forEach((v) => { total++; console.log(`  [${v.impact}] ${v.id}: ${v.help}`); });
  }
  await p.close();
}
await b.close();
console.log(total ? `\n${total} violation groups` : "\nNo a11y violations.");
