import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const origin = new URL(process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:4173')
  .origin
const html = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { routes } = await vite.ssrLoadModule('/src/config/site.ts')
  const { ru: t } = await vite.ssrLoadModule('/src/translations/ru.ts')
  const { Header } = await vite.ssrLoadModule('/src/components/Header.tsx')
  const { Home } = await vite.ssrLoadModule('/src/sections/Home.tsx')
  const { DemoPage } = await vite.ssrLoadModule('/src/pages/Demos.tsx')
  // Render meaningful, indexable HTML on each public URL. React restores the saved language on load.
  const header = renderToStaticMarkup(h(Header, { t, lang: 'ru', setLang: () => {} }))
  for (const [i, path] of routes.entries()) {
    const project = t.projects[i - 1]
    const title = project
      ? project.name + ' · ' + t.demoLabel + ' — ASTRA TECH'
      : 'ASTRA TECH — IT-студия в Худжанде, Таджикистан'
    const description = project ? project.desc + ' ' + t.demoNotice : t.servicesIntro + ' ' + t.studio
    const body = renderToStaticMarkup(project ? h(DemoPage, { t, index: i - 1 }) : h(Home, { t }))
    const page = html
      .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + '</title>')
      .replace(
        /(<meta\s+(?:property="og:description"|name="description")\s+content=")[^"]*"/g,
        '$1' + escape(description) + '"',
      )
      .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + escape(title) + '"')
      .replace('content="/og.jpg"', 'content="' + origin + '/og.jpg"')
      .replace(
        '</head>',
        '<link rel="canonical" href="' +
          origin +
          path +
          '"/><meta property="og:url" content="' +
          origin +
          path +
          '"/></head>',
      )
      .replace('<div id="root"></div>', () => '<div id="root">' + header + body + '</div>')
    await mkdir('dist' + path, { recursive: true })
    await writeFile('dist' + path + 'index.html', page)
  }
  await writeFile(
    'dist/404.html',
    html
      .replace(/<title>.*?<\/title>/, '<title>404 — ASTRA TECH</title>')
      .replace('</head>', '<meta name="robots" content="noindex"/></head>')
      .replace(
        '<div id="root"></div>',
        '<div id="root"><main class="section not-found"><span>404</span><h1>' +
          t.notFound +
          '</h1><a href="/">' +
          t.home +
          '</a></main></div>',
      ),
  )
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes.map((path) => '<url><loc>' + escape(origin + path) + '</loc></url>').join('') +
      '</urlset>',
  )
} finally {
  await vite.close()
}
