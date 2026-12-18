// Renders the OG images with headless Chrome (macOS). Run locally, then commit
// the PNGs: the build itself never needs Chrome.
//   node scripts/generate-og.mjs [path/to/font.otf]
// The font file is deliberately not in the repo.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { pages } from './og-pages.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const font = resolve(process.argv[2] ?? join(homedir(), 'Downloads', 'Serif Med.otf'))
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
if (!existsSync(font)) throw new Error(`Font not found: ${font}`)
if (!existsSync(chrome)) throw new Error('Google Chrome not found')
mkdirSync(join(root, 'public/og'), { recursive: true })

const jobs = [
  { title: 'Joey Pescatore', out: 'public/og-image.png' },
  ...pages.map((p) => ({ title: p.ogTitle, out: `public${p.image.split('?')[0]}` })),
]

for (const job of jobs) {
  const url = new URL(pathToFileURL(join(root, 'scripts/og/template.html')))
  url.searchParams.set('title', job.title)
  url.searchParams.set('font', pathToFileURL(font).href)
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=4000', '--allow-file-access-from-files',
    `--screenshot=${join(root, job.out)}`, url.href,
  ], { stdio: 'ignore' })
  console.log('wrote', job.out)
}
