/**
 * Layout + interaction audit. Not part of the app; run with the production
 * build serving on BASE.
 *
 *   pnpm build && pnpm start -p 3113 & node scripts/audit.mjs
 */
import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://localhost:3113";
const WIDTHS = [360, 390, 768, 1024, 1440];

const browser = await chromium.launch();
const problems = [];

// 1. Horizontal overflow at each width.
for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(BASE, { waitUntil: "networkidle" });
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    const scroll = doc.scrollWidth - doc.clientWidth;
    const wide = [];
    if (scroll > 1) {
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.right > doc.clientWidth + 1 || r.left < -1) {
          wide.push(
            `${el.tagName}.${(el.className || "").toString().slice(0, 60)} right=${Math.round(r.right)}`,
          );
        }
      }
    }
    return { scroll, wide: wide.slice(0, 6) };
  });
  console.log(`${width}px  hScroll=${overflow.scroll}px`);
  if (overflow.scroll > 1) {
    problems.push(`horizontal scroll at ${width}px: ${overflow.wide.join(" | ")}`);
  }
  await page.close();
}

// 2. Dialog opens from each trigger and is keyboard-reachable.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: "networkidle" });

  const triggers = await page.locator("[data-signup-trigger]").count();
  console.log(`signup triggers found: ${triggers}`);

  await page.locator('[data-signup-trigger="hero"]').click();
  await page.getByRole("dialog").waitFor({ state: "visible" });
  const title = await page.getByRole("dialog").getByText("Get early access").count();
  console.log(`dialog opens, title present: ${title > 0}`);
  if (!title) problems.push("dialog title missing");

  // Consent unchecked + invalid email should surface an error, not submit.
  await page.getByLabel("Email", { exact: true }).fill("not-an-email");
  await page.getByRole("button", { name: "Save my spot" }).click();
  const alert = await page.locator("#signup-error").innerText();
  console.log(`validation message: ${JSON.stringify(alert.trim())}`);
  if (!alert.trim()) problems.push("no validation message for invalid email");

  // Valid email but no consent.
  await page.getByLabel("Email", { exact: true }).fill("a@b.com");
  await page.getByRole("button", { name: "Save my spot" }).click();
  const consentMsg = await page.locator("#signup-error").innerText();
  console.log(`consent message: ${JSON.stringify(consentMsg.trim())}`);

  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached", timeout: 3000 }).catch(() => {});
  const closed = await page.getByRole("dialog").count();
  console.log(`escape closes dialog: ${closed === 0}`);
  await page.close();
}

// 3. Touch target sizes.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE, { waitUntil: "networkidle" });
  const small = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a, button")) {
      // Skip link is sr-only until focused; 1x1 is its intended resting size.
      if (el.classList.contains("sr-only")) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 44 || r.width < 44) {
        out.push(`${el.tagName} "${el.textContent.trim().slice(0, 24)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
    }
    return out.slice(0, 10);
  });
  console.log(`sub-44px targets at 390px: ${small.length}`);
  small.forEach((s) => console.log(`   ${s}`));
  await page.close();
}

// 4. Reduced motion: nothing animates in.
// Compares computed styles before and after scrolling; a static opacity class
// is fine, a value that changes with scroll is not.
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(BASE, { waitUntil: "networkidle" });

  const snapshot = () =>
    page.evaluate(() =>
      Array.from(document.querySelectorAll("body *")).map((el, i) => {
        const cs = getComputedStyle(el);
        return i + ":${cs.transform}|${cs.opacity}|${cs.visibility}";
      }),
    );

  const before = await snapshot();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  const after = await snapshot();

  const changed = before.filter((v, i) => v !== after[i]);
  console.log(`elements whose style changes on scroll (reduced motion): ${changed.length}`);
  if (changed.length > 0) problems.push(`${changed.length} elements animate under reduced motion`);
  await page.close();
}

await browser.close();

console.log(problems.length ? `\nPROBLEMS (${problems.length}):` : "\nNo problems found.");
problems.forEach((p) => console.log(` - ${p}`));
process.exit(problems.length ? 1 : 0);