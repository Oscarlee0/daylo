import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3116/", { waitUntil: "networkidle" });
const m = await p.evaluate(() => new Promise((resolve) => {
  const out = {};
  new PerformanceObserver((l) => { for (const e of l.getEntries()) out.lcp = e.startTime; })
    .observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls = (out.cls||0) + e.value; })
    .observe({ type: "layout-shift", buffered: true });
  setTimeout(() => {
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    out.fcp = fcp ? fcp.startTime : null;
    const nav = performance.getEntriesByType("navigation")[0];
    out.ttfb = nav ? nav.responseStart - nav.requestStart : null;
    out.jsKB = Math.round(performance.getEntriesByType("resource")
      .filter(r => r.name.endsWith(".js")).reduce((a,r)=>a+r.transferSize,0)/1024);
    resolve(out);
  }, 1200);
}));
console.log(`FCP   ${Math.round(m.fcp)}ms`);
console.log(`LCP   ${Math.round(m.lcp ?? NaN)}ms   (target < 2500)`);
console.log(`TTFB  ${Math.round(m.ttfb)}ms`);
console.log(`CLS   ${(m.cls ?? 0).toFixed(4)}   (target < 0.1)`);
console.log(`JS    ${m.jsKB} KB transferred`);
await b.close();
