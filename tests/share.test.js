import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { pageHtml } from '../server/html.js';
import { pageMeta, SHARE_PAGES } from '../server/share.js';

const template = await readFile(
  new URL('../index.html', import.meta.url),
  'utf8',
);

test('each fixed page gets its own metadata, and its card exists', async () => {
  for (const page of SHARE_PAGES) {
    const html = pageHtml(template, pageMeta(page));
    const image = `https://movievault.ashwin.co.in/og/${page}.jpg?v=1`;
    assert.ok(html.includes(`property="og:image" content="${image}"`));
    assert.ok(html.includes(`name="twitter:image" content="${image}"`));
    assert.ok(html.includes(`href="https://movievault.ashwin.co.in/${page}"`));
    assert.match(html, /src="\/src\/main.jsx"/);
    const card = await readFile(
      new URL(`../public/og/${page}.jpg`, import.meta.url),
    );
    assert.equal(card.readUInt16BE(0), 0xffd8);
  }
});

test('metadata HTML helper escapes what it inserts', () => {
  const html = pageHtml(template, {
    ...pageMeta('search'),
    title: 'A "film" <script>alert(1)</script>',
    description: 'A story & more.',
  });
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.match(html, /content="A story &amp; more\."/);
});
