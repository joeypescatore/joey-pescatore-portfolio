// Runs after `vite build`. The site is a single-page app, so link previews
// (iMessage, Slack, X) only ever see index.html. For each page in og-pages.mjs
// this writes a copy of dist/index.html with that page's own title,
// description and OG image, at dist/_pages/<file>.html. vercel.json rewrites
// the page's URL to that file.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, pages } from './og-pages.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Guards: every article, case study and rewrite must be covered.
const covered = new Set(pages.map((p) => p.path))
const wanted = [
  ...[...read('src/data/posts.ts').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => `/writing/${m[1]}`),
  ...[...read('src/data/portfolio.ts').matchAll(/^\s{4}slug: '([^']+)'/gm)]
    .map((m) => m[1])
    .filter((s) => s !== 'proximity-thinking')
    .map((s) => `/${s}`),
]
const missing = wanted.filter((p) => !covered.has(p))
if (missing.length) throw new Error(`Add to scripts/og-pages.mjs: ${missing.join(', ')}`)
const rewrites = JSON.parse(read('vercel.json')).rewrites.map((r) => r.source)
const noRewrite = pages.filter((p) => !rewrites.includes(p.path)).map((p) => p.path)
if (noRewrite.length) throw new Error(`Add a vercel.json rewrite for: ${noRewrite.join(', ')}`)

const base = readFileSync(join(root, 'dist/index.html'), 'utf8')
const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 's')
  if (!re.test(html)) throw new Error(`index.html has no ${attr}="${key}" tag`)
  return html.replace(re, (_, a, b) => `${a}${esc(value)}${b}`)
}

for (const page of pages) {
  const url = `${SITE}${page.path}`
  const image = `${SITE}${page.image}`
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  html = setMeta(html, 'name', 'description', page.description)
  html = setMeta(html, 'property', 'og:title', page.title)
  html = setMeta(html, 'property', 'og:description', page.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'name', 'twitter:title', page.title)
  html = setMeta(html, 'name', 'twitter:description', page.description)
  html = setMeta(html, 'name', 'twitter:image', image)
  const out = join(root, 'dist/_pages', `${page.file}.html`)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log('og page:', page.path)
}
