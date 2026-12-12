import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const baseUrl = process.env.UI_BASE_URL || 'http://localhost:4322/personal-site/';
const output = '.superpowers/sdd/2026-12-12-editorial-landing/edge';
await mkdir(output, { recursive: true });

// Explicit channel: use the installed Microsoft Edge, without downloading a browser.
const browser = await chromium.launch({ channel: 'msedge', headless: false });
const errors = [];
const results = [];
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  for (const lang of ['ru', 'en']) {
    for (const width of [320, 360, 768, 1440, 2560]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`${baseUrl}${lang}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      // Complete the short entrance animation before assessing its final position.
      await page.locator('.hero-intro').evaluate(async (element) => {
        await Promise.all(element.getAnimations().map((animation) => animation.finished));
      });
      const geometry = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        language: [...document.querySelectorAll('.language a')].map((node) => {
          const { left, right, width, height } = node.getBoundingClientRect();
          return { left, right, width, height };
        }),
        brokenImages: [...document.images].filter((image) => image.complete && !image.naturalWidth).map((image) => image.src),
      }));
      assert.ok(geometry.scroll <= geometry.width, `${lang}/${width}: horizontal overflow ${JSON.stringify(geometry)}`);
      for (const link of geometry.language) {
        assert.ok(link.left >= 0 && link.right <= width && link.width >= 44 && link.height >= 44);
      }
      assert.deepEqual(geometry.brokenImages, []);
      assert.equal(await page.locator('.contact-links .button').getAttribute('href'), 'https://t.me/ratibordas');
      const faq = page.locator('details').first();
      await faq.locator('summary').click();
      assert.equal(await faq.getAttribute('open'), '');
      await faq.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await faq.getAttribute('open'), null);
      if ([360, 1440].includes(width)) {
        await page.evaluate(() => {
          document.activeElement?.blur();
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
        await page.screenshot({ path: `${output}/${lang}-${width}.png`, fullPage: true });
        await page.locator('.contact').screenshot({ path: `${output}/contact-${lang}-${width}.png` });
      }
      results.push(`${lang}: ${width}px — reflow, language targets, images, FAQ pointer/keyboard passed`);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${baseUrl}ru/`);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('.skip-link').evaluate((node) => node === document.activeElement), true);
  assert.equal(await page.locator('.skip-link').evaluate((node) => getComputedStyle(node).outlineStyle), 'solid');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('main').evaluate((node) => node === document.activeElement), true);
  await page.locator('.language a[lang="en"]').click();
  await page.waitForURL(`${baseUrl}en/`);
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('.language a[lang="ru"]').click();
  await page.waitForURL(`${baseUrl}ru/`);
  assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.hero-intro').evaluate((node) => getComputedStyle(node).animationName), 'none');
  assert.equal(await page.locator('html').evaluate((node) => getComputedStyle(node).scrollBehavior), 'auto');
  for (const lang of ['ru', 'en']) {
    await page.goto(`${baseUrl}${lang}/`);
    await page.addStyleTag({ content: ':root { font-size: 200%; }' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${lang}: enlarged text overflow`);
  }
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 900 } });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(`${baseUrl}ru/`);
  await noJsPage.locator('summary').first().click();
  assert.equal(await noJsPage.locator('details').first().getAttribute('open'), '');
  await noJsPage.locator('.language a[lang="en"]').click();
  await noJsPage.waitForURL(`${baseUrl}en/`);
  assert.equal(await noJsPage.locator('html').getAttribute('lang'), 'en');
  assert.deepEqual(errors, []);
  results.push('Skip link and focus, RU/EN navigation, reduced motion, 200% text, JavaScript disabled passed');
  for (const lang of ['ru', 'en']) {
    for (const width of [320, 360, 768, 1440, 2560]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`${baseUrl}${lang}/`);
      await page.locator('.booking-note a').click();
      await page.waitForURL(`${baseUrl}${lang}/offer/`);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${lang}/offer/${width}: overflow`);
      await page.locator('.legal-toc a[href="#provider"]').click();
      await page.waitForURL(`${baseUrl}${lang}/offer/#provider`);
      assert.equal(await page.locator('.legal-contacts a').first().getAttribute('href'), 'mailto:ratibor.shu.work@gmail.com');
      const other = lang === 'ru' ? 'en' : 'ru';
      await page.locator(`.language a[lang="${other}"]`).click();
      await page.waitForURL(`${baseUrl}${other}/offer/`);
      assert.equal(await page.locator('html').getAttribute('lang'), other);
      if ([360, 1440].includes(width)) {
        await page.screenshot({ path: `${output}/offer-${other}-${width}-top.png` });
        await page.screenshot({ path: `${output}/offer-${other}-${width}.png`, fullPage: true });
      }
      results.push(`${lang}: offer ${width}px — linked page, reflow, contents, contact and equivalent language switch passed`);
    }
  }
  for (const lang of ['ru', 'en']) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`${baseUrl}${lang}/offer/`);
    await page.addStyleTag({ content: ':root { font-size: 200%; }' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${lang}/offer: enlarged text overflow`);
  }
  await noJsPage.goto(`${baseUrl}ru/`);
  await noJsPage.locator('.booking-note a').click();
  await noJsPage.waitForURL(`${baseUrl}ru/offer/`);
  await noJsPage.locator('.language a[lang="en"]').click();
  await noJsPage.waitForURL(`${baseUrl}en/offer/`);
  assert.equal(await noJsPage.locator('html').getAttribute('lang'), 'en');
  assert.deepEqual(errors, []);
  results.push('Offer 200% text and JavaScript-disabled navigation passed');
  await writeFile(`${output}/results.json`, JSON.stringify({ browser: `Microsoft Edge ${browser.version()}`, baseUrl, results, errors }, null, 2));
  console.log(`Microsoft Edge ${browser.version()}: ${results.length} check groups passed. Screenshots: ${output}`);
} finally {
  await browser.close();
}
