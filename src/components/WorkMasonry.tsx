import { useEffect, useRef, useState } from 'react'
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
    <div className="wm" style={{ padding: `96px ${pad}px 120px`, gap }}>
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
