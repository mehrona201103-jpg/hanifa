import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
test('pre-rendered site and working local links', async () => {
  const map = await readFile('dist/sitemap.xml', 'utf8')
  const urls = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]))
  assert.equal(urls.length, 4)
  for (const { pathname } of urls) {
    const html = await readFile('dist' + pathname + 'index.html', 'utf8')
    assert.match(html, /<h1/)
    assert.match(html, /rel="canonical"/)
    assert.match(html, /property="og:image" content="https?:\/\//)
    for (const [, path] of html.matchAll(/(?:href|src|srcSet|srcset)="(\/[^"]*)"/g)) {
      const file = path.split('#')[0]
      await access('dist' + file + (file.endsWith('/') ? 'index.html' : ''))
    }
  }
  for (const file of ['robots.txt', 'favicon.svg', 'og.jpg', '404.html']) await access('dist/' + file)
  assert.match(await readFile('dist/404.html', 'utf8'), /noindex/)
})
