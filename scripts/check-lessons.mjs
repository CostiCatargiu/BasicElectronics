// Checks lessons in a real browser (Microsoft Edge) against a running site, in English and in Romanian:
//   - every <CodeCell> runs without a Python error
//   - every <Exercise>: the solution passes all tests, and the starter code does not
//   - no broken math (KaTeX errors), no page errors, and no English left on a Romanian page
//
// Usage (with the site running, for example through start.bat):
//   node scripts/check-lessons.mjs                    all lessons, both languages
//   node scripts/check-lessons.mjs ohms-law           one or more lessons by slug
//   LANGS=ro node scripts/check-lessons.mjs           one language
//   BASE_URL=http://localhost:3100 node scripts/check-lessons.mjs
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const LANGS = (process.env.LANGS ?? "en,ro").split(",");
const RUN_TIMEOUT = 240_000;
const PAGE_TIMEOUT = 120_000;

// The words of the buttons, per language (they come from src/i18n/dictionaries).
const WORDS = {
  en: { run: "Run", check: "Run & check", show: "Show solution", copy: "Copy the solution into the editor" },
  ro: { run: "Rulează", check: "Rulează și verifică", show: "Arată soluția", copy: "Copiază soluția în editor" },
};
// Strings that must not appear on a Romanian page (interface texts of the English version).
const ENGLISH_LEAKS = ["Check yourself", "Key ideas", "Step by step", "Mark lesson as complete", "Was this lesson clear", "Everyday comparison", "Where this is used"];

let slugs = process.argv.slice(2);
if (!slugs.length) {
  const { lessons } = await (await fetch(`${BASE}/api/lessons`)).json();
  slugs = lessons.map((l) => l.slug);
}

const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await context.newPage();
page.setDefaultNavigationTimeout(PAGE_TIMEOUT);
page.on("dialog", (d) => d.accept());
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(e.message));

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`  ✗ ${msg}`);
};
const ok = (msg) => console.log(`  ✓ ${msg}`);

async function waitForRun(root, before) {
  await page.waitForFunction(([el, n]) => Number(el.getAttribute("data-runs")) > n, [await root.elementHandle(), before], { timeout: RUN_TIMEOUT });
}

for (const lang of LANGS) {
  const w = WORDS[lang];
  for (const slug of slugs) {
    console.log(`\n${lang}/${slug}`);
    pageErrors.length = 0;
    const res = await page.goto(`${BASE}/${lang}/lessons/${slug}`);
    if (!res || res.status() !== 200) {
      fail(`page returned ${res?.status()}`);
      continue;
    }
    await page.locator("article, .border-dashed").first().waitFor({ timeout: 60_000 });
    if (!(await page.locator("article").count())) {
      console.log("  - lesson not written yet");
      continue;
    }

    const katexErrors = await page.locator("article .katex-error").count();
    if (katexErrors) fail(`${katexErrors} math formula(s) failed to render`);
    else ok("math renders");

    if (lang === "ro") {
      const text = await page.locator("#lesson-root").innerText();
      const leaks = ENGLISH_LEAKS.filter((s) => text.includes(s));
      if (leaks.length) fail(`English interface text on the Romanian page: ${leaks.join(", ")}`);
      else ok("no English interface text");
    }

    const cells = page.locator("[data-codecell]");
    const nCells = await cells.count();
    for (let i = 0; i < nCells; i++) {
      const cell = cells.nth(i);
      await cell.scrollIntoViewIfNeeded();
      const before = Number(await cell.getAttribute("data-runs"));
      await cell.getByRole("button", { name: new RegExp(w.run) }).first().click();
      try {
        await waitForRun(cell, before);
      } catch {
        fail(`code cell ${i + 1}: did not finish within ${RUN_TIMEOUT / 1000}s`);
        continue;
      }
      const err = cell.locator("[data-error]");
      if (await err.count()) fail(`code cell ${i + 1}: ${(await err.innerText()).split("\n").slice(-1)[0]}`);
      else ok(`code cell ${i + 1} runs (${await cell.locator('img[alt^="Plot"]').count()} plot(s))`);
    }

    const exercises = page.locator("[data-exercise]");
    const nEx = await exercises.count();
    for (let i = 0; i < nEx; i++) {
      const ex = exercises.nth(i);
      const id = await ex.getAttribute("data-exercise");
      await ex.scrollIntoViewIfNeeded();

      // 1. The starter code must not pass.
      let before = Number(await ex.getAttribute("data-runs"));
      await ex.getByRole("button", { name: new RegExp(w.check) }).click();
      try {
        await waitForRun(ex, before);
      } catch {
        fail(`exercise ${id}: starter run timed out`);
        continue;
      }
      const starterFails = await ex.locator('[data-test="fail"]').count();
      if (starterFails) ok(`exercise ${id}: starter code fails ${starterFails} test(s), as it should`);
      else fail(`exercise ${id}: the starter code already passes all tests`);

      // 2. The solution must pass every test.
      const showBtn = ex.getByRole("button", { name: w.show });
      if (!(await showBtn.count())) {
        fail(`exercise ${id}: has no <Solution>`);
        continue;
      }
      await showBtn.click();
      await ex.getByRole("button", { name: w.copy }).click();
      before = Number(await ex.getAttribute("data-runs"));
      await ex.getByRole("button", { name: new RegExp(w.check) }).click();
      try {
        await waitForRun(ex, before);
      } catch {
        fail(`exercise ${id}: solution run timed out`);
        continue;
      }
      const failed = ex.locator('[data-test="fail"]');
      const passedN = await ex.locator('[data-test="pass"]').count();
      if (await failed.count()) {
        const msgs = await failed.allInnerTexts();
        fail(`exercise ${id}: the solution fails ${msgs.length} test(s): ${msgs.map((m) => m.replace(/\s+/g, " ")).join(" | ")}`);
      } else if (passedN === 0) fail(`exercise ${id}: no tests ran`);
      else ok(`exercise ${id}: solution passes all ${passedN} tests`);
    }

    const nQuiz = await page.locator("article .not-prose >> text=/Check yourself|Verifică-te/").count();
    console.log(`  · ${nCells} code cell(s), ${nEx} exercise(s), ${nQuiz} quiz(zes)`);
    for (const e of pageErrors) fail(`page error: ${e}`);
  }
}

await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
