// Usage: node shots.mjs <url-or-html-file> [outDir=design-shots]
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const [target, out = "design-shots"] = process.argv.slice(2);
if (!target) { console.log("SHOTS: pass a URL or an .html file"); process.exit(2); }

let chromium;
try {
  // Resolve from the user's project, because this script lives in the skill folder.
  ({ chromium } = createRequire(path.resolve("package.json"))("playwright"));
} catch {
  console.log("SHOTS: not run. In your project: npm i -D playwright && npx playwright install chromium");
  process.exit(2);
}

const url = /^(https?|file):/i.test(target) ? target : pathToFileURL(path.resolve(target)).href;
fs.mkdirSync(out, { recursive: true });

// Playwright's own browser first, then the Chrome or Edge already on the computer.
let browser;
for (const channel of [undefined, "chrome", "msedge"]) {
  browser = await chromium.launch({ channel }).catch(() => null);
  if (browser) break;
}
if (!browser) { console.log("SHOTS: not run, no browser found. In your project: npx playwright install chromium"); process.exit(2); }

const res = [];
let bad = 0;
try {
  // 1366x650 is a short laptop window: first screen only, where hero text collides.
  for (const [w, h, fullPage] of [[360, 800, true], [768, 1024, true], [1024, 768, true], [1440, 900, true], [1366, 650, false]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const reply = await page.goto(url, { waitUntil: "load" });
    if (reply && reply.status() >= 400) throw new Error(`HTTP ${reply.status()} from ${url}`);
    await page.waitForTimeout(800);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) bad++;
    await page.screenshot({ path: path.join(out, `${w}x${h}.png`), fullPage });
    res.push(`${w}x${h}:${sw > w ? `OVERFLOW(${sw}px)` : "ok"}`);
    await page.close();
  }
} catch (e) {
  console.log(`SHOTS: failed. ${e.message}`);
  process.exitCode = 2;
} finally {
  await browser.close();
}
if (!process.exitCode) {
  console.log(`SHOTS: ${res.join(" ")} -> ${out}/`);
  process.exitCode = bad ? 1 : 0;
}
