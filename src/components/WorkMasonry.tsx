import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { items, Tile } from './WorkCanvas'
import './WorkCanvas.css'
import './WorkMasonry.css'

// Work page, vertical version: the same tiles as the canvas, laid out as a
// normal scrolling masonry (top-aligned columns, each tile at its natural
// height, gap about 15% of a tile's width, like the Cosmos profile grid).

export function WorkMasonry() {
  // clientWidth excludes the scrollbar. Start from the real width, not a desktop
  // guess: an oversized first render makes phones widen the layout viewport to
  // fit it, and every later measurement then reads that widened width.
  const readWidth = () => (typeof document === 'undefined' ? 1440 : document.documentElement.clientWidth)
  const [vw, setVw] = useState(readWidth)
  const moved = useRef(false)

  useEffect(() => {
    const measure = () => setVw(readWidth())
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // First visit to Work in this browser session only: whatever is on screen
  // rises in, quickly, one tile just after another. Runs before paint so the
  // tiles never flash at their final spot first.
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('work-intro') === '1'
      sessionStorage.setItem('work-intro', '1')
    } catch {
      /* storage blocked: treat as seen, skip the animation */
      seen = true
    }
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cells = Array.from(root.current?.querySelectorAll<HTMLElement>('.wm-cell') ?? [])
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.top < window.innerHeight && r.bottom > 0)
      .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left)
    cells.forEach(({ el }, i) => {
      el.style.setProperty('--d', `${i * 70}ms`)
      el.classList.add('wm-rise')
      el.addEventListener('animationend', () => el.classList.remove('wm-rise'), { once: true })
    })
  }, [])

  const cols = vw < 640 ? 1 : 3
  const pad = vw < 640 ? 16 : 32
  const content = vw - pad * 2
  const tw = content / (cols + 0.15 * (cols - 1))
  const gap = cols === 1 ? 24 : tw * 0.15

  // each tile goes to whichever column is currently shortest
  const heights = Array(cols).fill(0)
  const columns: (typeof items)[] = Array.from({ length: cols }, () => [])
  for (const it of items) {
    const c = heights.indexOf(Math.min(...heights))
    columns[c].push(it)
    heights[c] += tw / it.aspect + gap
  }

  return (
    <div ref={root} className="wm" style={{ padding: `96px ${pad}px 120px`, gap }}>
      {columns.map((col, i) => (
        <div key={i} className="wm-col" style={{ width: tw, gap }}>
          {col.map((it) => (
            <div key={it.key} className="wm-cell" style={{ width: tw, height: tw / it.aspect }}>
              <Tile item={it} x={0} y={0} w={tw} h={tw / it.aspect} moved={moved} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
