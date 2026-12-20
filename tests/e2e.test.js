/* Browser tests (acceptance criteria from TODO-spec.md).
 * Needs Playwright, which is NOT a project dependency (the app itself has none).
 * Run: `node tests/e2e.test.js`. Exits 0 with a SKIP message if Playwright is missing. */
'use strict';
const assert = require('assert');
const path = require('path');
const { pathToFileURL } = require('url');

let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.log('e2e tests: SKIPPED (playwright not installed)'); process.exit(0); }

const URL_ = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

async function add(p, text) { await p.fill('#new-title', text); await p.press('#new-title', 'Enter'); }
const titles = (p) => p.locator('.todo-item__title').allTextContents();

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL_);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // empty state is shown only when there are no tasks
  assert.ok(await page.isVisible('#empty-state'), 'empty-state visible with 0 tasks');

  // empty / whitespace rejected
  await add(page, '   ');
  assert.ok(await page.isVisible('#form-hint'));
  assert.strictEqual(await page.locator('.todo-item').count(), 0);

  // add via Enter and via button; HTML is not interpreted
  await add(page, 'الف');
  await page.fill('#new-title', '<b>ب</b>'); await page.click('text=افزودن');
  await add(page, 'ج');
  assert.strictEqual(await page.locator('.todo-item').count(), 3);
  assert.strictEqual(await page.locator('.todo-item b').count(), 0);
  assert.ok(!(await page.isVisible('#empty-state')), 'empty-state hidden when tasks exist');

  // reload keeps tasks
  await page.reload();
  assert.strictEqual(await page.locator('.todo-item').count(), 3);

  // toggle + counter counts only active
  await page.locator('.todo-item__check').nth(0).check();
  assert.ok((await page.locator('#counter').textContent()).startsWith('۲'));

  // filters
  await page.click('[data-filter=active]');
  assert.strictEqual(await page.locator('.todo-item').count(), 2);
  await page.click('[data-filter=done]');
  assert.deepStrictEqual(await titles(page), ['الف']);
  await page.click('[data-filter=all]');
  assert.strictEqual(await page.locator('.todo-item').count(), 3);

  // edit: Esc cancels, Enter saves (trimmed), empty rejected
  await page.locator('.todo-item__title').nth(2).dblclick();
  await page.fill('.todo-item__edit', 'عوض'); await page.press('.todo-item__edit', 'Escape');
  assert.strictEqual((await titles(page))[2], 'ج');
  await page.locator('.todo-item__title').nth(2).dblclick();
  await page.fill('.todo-item__edit', '  جدید '); await page.press('.todo-item__edit', 'Enter');
  assert.strictEqual((await titles(page))[2], 'جدید');
  await page.locator('.todo-item__title').nth(2).dblclick();
  await page.fill('.todo-item__edit', '  '); await page.press('.todo-item__edit', 'Enter');
  assert.strictEqual(await page.locator('.todo-item__edit').count(), 1, 'editor stays open on empty title');
  await page.press('.todo-item__edit', 'Escape');

  // delete + clear completed
  await page.locator('.todo-item__delete').nth(1).click();
  assert.strictEqual(await page.locator('.todo-item').count(), 2);
  await page.click('#clear-done');
  assert.deepStrictEqual(await titles(page), ['جدید']);
  await page.reload();
  assert.deepStrictEqual(await titles(page), ['جدید']);

  // layout: no horizontal overflow on a narrow screen
  await page.setViewportSize({ width: 360, height: 740 });
  assert.ok(!(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)));

  assert.deepStrictEqual(errors, [], 'no JavaScript errors');
  await browser.close();
  console.log('e2e tests: OK');
})().catch((e) => { console.error(e); process.exit(1); });
