import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const base = `/${(process.env.SITE_BASE || '').replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '') + '/';
const origin = 'https://ratibordas.github.io';

for (const lang of ['ru', 'en']) {
  const path = resolve(`dist/${lang}/index.html`);

  test(`${lang}: both services and booking links are present without JavaScript`, () => {
    assert.ok(existsSync(path), `Missing generated ${lang} page`);
    const html = readFileSync(path, 'utf8');
    assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`));
    assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1);
    assert.match(html, /id="engineers"/);
    assert.match(html, /id="business"/);
    assert.ok(html.includes(lang === 'ru' ? 'Для инженеров' : 'For engineers'));
    assert.ok(html.includes(lang === 'ru' ? 'Для команд и бизнеса' : 'For teams and businesses'));
    assert.ok(html.includes('https://eliquence.ru/specialist/ratibor-shugaev'));
    assert.ok(html.includes('https://getmentor.dev/mentor/ratibor-shugaev-4821'));
    assert.match(html, /<details[\s>]/);
    assert.doesNotMatch(html, /prototype-switcher|prototype-state|data-cycle/);
  });

  test(`${lang}: search metadata and language links use the deployment base`, () => {
    const html = readFileSync(path, 'utf8');
    const other = lang === 'ru' ? 'en' : 'ru';
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta\b(?=[^>]*name="description")(?=[^>]*content="[^"]{30,}")[^>]*>/);
    assert.ok(html.includes(`href="${base}${other}/"`));
    assert.match(html, new RegExp(`<link\\b(?=[^>]*rel="canonical")(?=[^>]*href="${origin}${base}${lang}/")[^>]*>`));
    for (const locale of ['ru', 'en']) {
      assert.match(html, new RegExp(`<link\\b(?=[^>]*hreflang="${locale}")(?=[^>]*href="${origin}${base}${locale}/")[^>]*>`));
    }
  });

  test(`${lang}: visitors can confirm that meetings are online before booking`, () => {
    const html = readFileSync(path, 'utf8');
    assert.ok(html.includes(lang === 'ru' ? 'Все встречи проходят онлайн' : 'All meetings take place online'));
  });

  test(`${lang}: the primary booking link leads to Telegram and the offer is reachable`, () => {
    const html = readFileSync(path, 'utf8');
    assert.match(html, /<a\b(?=[^>]*class="button")(?=[^>]*href="https:\/\/t\.me\/ratibordas")[^>]*>/);
    assert.ok(html.includes(`href="${base}${lang}/offer/"`));
    assert.doesNotMatch(html, /Заявка откроется|Your request will open/);
    const offer = resolve(`dist/${lang}/offer/index.html`);
    assert.ok(existsSync(offer), 'Missing linked service terms');
    const terms = readFileSync(offer, 'utf8');
    assert.match(terms, new RegExp(`<html[^>]*lang="${lang}"`));
    assert.ok(terms.includes('href="mailto:ratibor.shu.work@gmail.com"'));
    assert.ok(terms.includes('href="https://t.me/ratibordas"'));
    assert.doesNotMatch(terms, /Грузи[яиюеи]|Georgia|Tbilisi|Тбилиси/i);
    assert.ok(terms.includes(`href="${base}${lang === 'ru' ? 'en' : 'ru'}/offer/"`));
    assert.ok(terms.includes(`href="${origin}${base}${lang}/offer/"`));
  });

  test(`${lang}: experience and individual pricing match the approved content`, () => {
    const html = readFileSync(path, 'utf8');
    assert.match(html, /<dt>8\+<\/dt>/);
    assert.doesNotMatch(html, /8500|8[\s\u00a0\u202f]500|RUB|₽/);
  });

  test(`${lang}: share cards and structured identity use the canonical site`, () => {
    const html = readFileSync(path, 'utf8');
    for (const name of ['robots', 'author', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
      assert.ok(html.includes(`name="${name}"`), `Missing ${name}`);
    }
    assert.ok(html.includes('property="og:site_name"'));
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(json, 'Missing JSON-LD');
    const data = JSON.parse(json[1]);
    const person = data['@graph'].find((node) => node['@type'] === 'Person');
    assert.ok(person.sameAs.includes('https://eliquence.ru/specialist/ratibor-shugaev'));
    const page = data['@graph'].find((node) => node['@type'] === 'WebPage');
    assert.equal(page.url, `${origin}${base}${lang}/`);
    assert.equal(page.inLanguage, lang);
    assert.equal(page.mainEntity['@id'], person['@id']);
    assert.ok(html.includes(`href="${base}sitemap.xml"`));
  });

  test(`${lang}: local links and assets resolve on home and offer pages`, () => {
    for (const suffix of ['', 'offer/']) {
      const html = readFileSync(resolve(`dist/${lang}/${suffix}index.html`), 'utf8');
      const pageUrl = new URL(`${base}${lang}/${suffix}`, origin);
      const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
      for (const [, attribute, value] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
        if (/^(?:https?:|mailto:|tel:|data:)/.test(value)) continue;
        const url = new URL(value, pageUrl);
        assert.ok(url.pathname.startsWith(base), `${attribute} escaped base: ${value}`);
        const relative = decodeURIComponent(url.pathname.slice(base.length));
        if (url.hash && url.pathname === pageUrl.pathname) {
          assert.ok(ids.has(decodeURIComponent(url.hash.slice(1))), `Unknown anchor: ${value}`);
        }
        const localFile = resolve('dist', relative, url.pathname.endsWith('/') ? 'index.html' : '');
        assert.ok(existsSync(localFile), `Missing local asset/page: ${value}`);
      }
      for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
        assert.match(tag, /\balt="[^"]+"/);
        assert.match(tag, /\bwidth="\d+"/);
        assert.match(tag, /\bheight="\d+"/);
      }
    }
  });
}

test('production build excludes the throwaway prototype route', () => {
  assert.equal(existsSync(resolve('dist/prototype/index.html')), false);
});

test('CSS-only landing does not publish the prototype JavaScript bundle', () => {
  const files = readdirSync(resolve('dist'), { recursive: true });
  assert.deepEqual(files.filter((file) => file.endsWith('.js')), []);
});

test('sitemap lists only the canonical language pages', () => {
  const sitemap = readFileSync(resolve('dist/sitemap.xml'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(urls, ['ru', 'en'].map((lang) => `${origin}${base}${lang}/`));
});
