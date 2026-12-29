import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { caseStudies, sideProjects } from '../data/portfolio'
import './WorkCanvas.css'

// Work page: an endless, drag-to-pan canvas on white, laid out like Cosmos:
// about four columns, each tile nearly the column's width at its natural
// height, columns offset from one another. Tiles are generated on demand in
// every direction, so there is never an edge. Hover shows a label pill.

export type Item = {
  key: string
  /** hover chips: what it is, then a short descriptor */
  chips: string[]
  image: string
  video?: string
  webm?: string
  /** natural width / height of the media */
  aspect: number
  to?: string
  href?: string
  gated?: boolean
}

const [merge, , wavformCase] = caseStudies
const [inkin, wavformApp] = sideProjects

const baseItems: Item[] = [
  { key: 'eventual', chips: ['Eventual', 'Dashboard UI'], image: '/work/eventual.jpg', aspect: 0.96, to: '/eventual' },
  {
    key: 'aafonts',
    chips: ['AaFonts Website', 'JavaScript'],
    image: '/work/aafonts.jpg',
    video: '/work/aafonts.mp4',
    webm: '/work/aafonts.webm',
    aspect: 1.22,
  },
  {
    key: 'goons',
    chips: ['Dom Corleo, Title Card', 'Animation'],
    image: '/work/goons.jpg',
    video: '/work/goons.mp4',
    webm: '/work/goons.webm',
    aspect: 1.78,
  },
  { key: 'merge', chips: ['Merge', 'Skills Library UI'], image: merge.image, video: merge.video, aspect: 1.58, gated: true },
  {
    key: '404',
    chips: ['SolarTrak 404 Page', 'Animation'],
    image: '/work/404.jpg',
    video: '/work/404.mp4',
    aspect: 960 / 518,
  },
  {
    key: 'agent',
    chips: ['Eventual', 'Product Video'],
    image: '/work/agent.jpg',
    video: '/work/agent.mp4',
    webm: '/work/agent.webm',
    aspect: 1.37,
  },
  { key: 'wavform-case', chips: ['Wavform', 'Bottom Nav UI'], image: wavformCase.image, aspect: 1.57, to: '/wavform' },
  { key: 'inkin', chips: ['Inkin', 'Success Animation'], image: '/work/inkin.jpg', video: '/work/inkin.mp4', aspect: 1, href: inkin.href },
  {
    key: 'onboarding',
    chips: ['Onboarding Interaction', 'Wavform'],
    image: '/work/onboarding.jpg',
    video: '/work/onboarding.mp4',
    webm: '/work/onboarding.webm',
    aspect: 1,
  },
  {
    key: 'wavform-app',
    chips: ['Wavform', 'iOS App'],
    image: wavformApp.image,
    aspect: 1.78,
    href: wavformApp.href,
  },
]

// from the old Play site
const playItems: Item[] = [
  {
    key: 'quote-loading',
    chips: ['Generating Quote', 'Loading Animation'],
    image: '/work/quote-loading.jpg',
    video: '/work/quote-loading.mp4',
    aspect: 1714 / 1202,
  },
  {
    key: 'nutrition-scan',
    chips: ['Nutrition Label Scanner', 'Interaction'],
    image: '/work/nutrition-scan.jpg',
    video: '/work/nutrition-scan.mp4',
    aspect: 720 / 1566,
  },
  {
    key: 'timeline-gallery',
    chips: ['Timeline Photo Gallery', 'Interaction'],
    image: '/work/timeline-gallery.jpg',
    video: '/work/timeline-gallery.mp4',
    aspect: 1100 / 662,
  },
  { key: 'spotlight', chips: ['Spotlight Search', 'UI'], image: '/work/spotlight.jpg', video: '/work/spotlight.mp4', aspect: 960 / 720 },
  {
    key: 'onboarding2',
    chips: ['Wavform Sign Up Screen', 'Interaction'],
    image: '/work/onboarding2.jpg',
    video: '/work/onboarding2.mp4',
    aspect: 1,
  },
  { key: 'wavform-ad', chips: ['Wavform Ad', 'Video'], image: '/work/wavform-ad.jpg', video: '/work/wavform-ad.mp4', aspect: 16 / 9 },
  {
    key: 'quote-flow',
    chips: ['Eventual Quote Flow', 'Mobile UI'],
    image: '/work/quote-flow-phone.jpg',
    video: '/work/quote-flow-phone.mp4',
    aspect: 1,
  },
  { key: 'ovid', chips: ['Ovid', 'Portfolio Companion'], image: '/work/ovid.jpg', video: '/work/ovid.mp4', aspect: 3022 / 1550 },
  { key: 'shein', chips: ['Poster Design'], image: '/work/shein.jpg', aspect: 1200 / 1500 },
  { key: 'fazo', chips: ['Yung Fazo', 'Album Cover'], image: '/work/fazo.jpg', aspect: 1 },
  { key: 'icespice', chips: ['Ice Spice Title Card', 'Concept'], image: '/work/icespice.jpg', aspect: 1200 / 676 },
  { key: 'carti-a', chips: ['Playboi Carti Poster', 'Concept'], image: '/work/carti-a.jpg', aspect: 1080 / 1350 },
  { key: 'carti-b', chips: ['Playboi Carti Poster', 'Concept'], image: '/work/carti-b.jpg', aspect: 1200 / 1500 },
  { key: 'tana', chips: ['Tana Album Cover', 'Unused'], image: '/work/tana.jpg', aspect: 1 },
  { key: 'mobbin', chips: ['Mobbin Social Ads', 'Concept'], image: '/work/mobbin.jpg', aspect: 1600 / 613 },
  { key: 'eventual-nav', chips: ['Eventual Nav Bar', 'Dark Mode'], image: '/work/eventual-nav.jpg', aspect: 1753 / 1943 },
  { key: 'hhw', chips: ['HHW Instagram Graphic', 'Social'], image: '/work/hhw.jpg', aspect: 1 },
  {
    key: 'wavform-announce',
    chips: ['Wavform Announcement', 'Director'],
    image: '/work/wavform-announce.jpg',
    video: '/work/wavform-announce.mp4',
    aspect: 16 / 9,
  },
  {
    key: 'onelet',
    chips: ['Daily Game', 'JavaScript, UI'],
    image: '/work/onelet.jpg',
    video: '/work/onelet.mp4',
    webm: '/work/onelet.webm',
    aspect: 1280 / 694,
    href: 'https://onelet.xyz',
  },
  { key: 'never-apologize', chips: ['SoFaygo, Album Rollout Poster', 'Unused'], image: '/work/never-apologize.jpg', aspect: 1200 / 1800 },
  { key: 'park', chips: ['London', 'Cinematography & Coloring'], image: '/work/park.jpg', video: '/work/park.mp4', aspect: 16 / 9 },
  { key: 'cityisland', chips: ['City Island', 'Logo Design'], image: '/work/cityisland.jpg', aspect: 902 / 720 },
  { key: 'tote', chips: ['Tote Bag Design', 'Photography'], image: '/work/tote.jpg', aspect: 1200 / 1504 },
  { key: 'cover-a', chips: ['WFJ, Album Cover', 'Concept'], image: '/work/cover-a.jpg', aspect: 1 },
  { key: 'cover-b', chips: ['Frank Ocean, Advert, Mixed-Media', 'Concept'], image: '/work/cover-b.jpg', aspect: 1080 / 1350 },
  {
    key: 'dark',
    chips: ['Lil Tecca, Tour Visualizer', 'After Effects'],
    image: '/work/dark.jpg',
    video: '/work/dark.mp4',
    aspect: 720 / 406,
  },
]

// animations first, then UI, then graphics, then the art
const order = [
  'onboarding',
  '404',
  'inkin',
  'wavform-announce',
  'onelet',
  'agent',
  'ovid',
  'quote-flow',
  'onboarding2',
  'nutrition-scan',
  'timeline-gallery',
  'wavform-ad',
  'spotlight',
  'quote-loading',
  'park',
  'eventual',
  'eventual-nav',
  'wavform-app',
  'merge',
  'wavform-case',
  'aafonts',
  'mobbin',
  'hhw',
  'goons',
  'cover-b',
  'icespice',
  'never-apologize',
  'shein',
  'carti-a',
  'carti-b',
  'fazo',
  'tana',
  'cover-a',
  'tote',
  'cityisland',
  'dark',
]
const byKey = new Map([...baseItems, ...playItems].map((it) => [it.key, it]))
export const items: Item[] = order.map((k) => {
  const it = byKey.get(k)
  if (!it) throw new Error(`unknown work item: ${k}`)
  return it
})

const N = items.length
const mod = (n: number, m: number) => ((n % m) + m) % m
// every column shows the same set in a different order, shifted per column
const ROT = 5
// per-column vertical start, as a fraction of one tile, so columns don't line up
const PHASE = [0, 0.45, 0.15, 0.7, 0.3]
const Y_BUCKET = 150
const Y_MARGIN = 500

export function Tile({
  item,
  x,
  y,
  w,
  h,
  moved,
}: {
  item: Item
  x: number
  y: number
  w: number
  h: number
  moved: React.MutableRefObject<boolean>
}) {
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const started = useRef(false)
  const [gate, setGate] = useState(false)
  const [shake, setShake] = useState(0)

  // only play a clip while its tile is actually on screen
  useEffect(() => {
    const v = vid.current
    const el = ref.current
    if (!v || !el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        // an animation like the 404 should start from its first frame as it lands
        if (v.paused && !started.current) v.currentTime = 0
        started.current = true
        v.play().catch(() => {})
      } else v.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const interactive = !!(item.to || item.href || item.gated)

  function open() {
    if (moved.current) return
    if (item.gated) setGate(true)
    else if (item.to) navigate(item.to)
    else if (item.href) window.open(item.href, '_blank', 'noopener')
  }

  return (
    <div ref={ref} className={`wc-tile${interactive ? ' is-link' : ''}`} style={{ left: x, top: y, width: w }}>
      <div
        className="wc-media"
        style={{ height: h }}
        role={interactive ? 'link' : undefined}
        tabIndex={interactive ? 0 : -1}
        onClick={open}
        onKeyDown={(e) => e.key === 'Enter' && open()}
      >
        {item.video ? (
          <video ref={vid} poster={item.image} muted loop playsInline preload="metadata" draggable={false}>
            {item.webm && <source src={item.webm} type="video/webm" />}
            <source src={item.video} type="video/mp4" />
          </video>
        ) : (
          <img src={item.image} alt="" draggable={false} />
        )}
        <div className="wc-chips">
          {item.chips.map((t) => (
            <span key={t} className="wc-chip">
              {t}
            </span>
          ))}
        </div>
        {gate && (
          <form
            key={shake}
            className="wc-gate"
            onSubmit={(e) => {
              e.preventDefault()
              setShake((n) => n + 1)
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <input
              type="password"
              placeholder="Password"
              autoFocus
              autoComplete="off"
              onKeyDown={(e) => e.key === 'Escape' && setGate(false)}
              onBlur={() => setGate(false)}
            />
          </form>
        )}
      </div>
    </div>
  )
}

export function WorkCanvas() {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const moved = useRef(false)
  const [view, setView] = useState({ w: 1440, h: 900 })
  // top-left column and vertical bucket currently in view
  const [origin, setOrigin] = useState({ c: 0, yb: 0 })

  // Cosmos: four columns across, each tile nearly fills its column
  const cols = view.w < 700 ? 2 : 3
  const pitch = view.w / cols
  const gap = pitch * 0.09
  const tw = pitch - gap

  // prefix heights for each of the N rotations, and one column's total height
  const { pref, total } = useMemo(() => {
    const hs = items.map((it) => tw / it.aspect + gap)
    const pref = Array.from({ length: N }, (_, r) => {
      let acc = 0
      return Array.from({ length: N }, (_, j) => {
        const v = acc
        acc += hs[(j + r) % N]
        return v
      })
    })
    return { pref, total: hs.reduce((a, b) => a + b, 0) }
  }, [tw, gap])

  useEffect(() => {
    const measure = () => setView({ w: window.innerWidth, h: window.innerHeight })
    measure()
    window.addEventListener('resize', measure)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('resize', measure)
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const el = root.current
    const lay = layer.current
    if (!el || !lay) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ox = window.innerWidth * 0.132 - (pitch + gap / 2)
    let oy = 70
    let vx = 0
    let vy = 0
    let raf = 0
    let down = false
    let sx = 0
    let sy = 0
    let lx = 0
    let ly = 0
    let cur = { c: NaN, yb: NaN }

    const apply = () => {
      lay.style.transform = `translate3d(${ox}px, ${oy}px, 0)`
      const c = Math.floor(-ox / pitch) - 1
      const yb = Math.floor(-oy / Y_BUCKET)
      if (c !== cur.c || yb !== cur.yb) {
        cur = { c, yb }
        setOrigin({ c, yb })
      }
    }
    const glide = () => {
      ox += vx
      oy += vy
      vx *= 0.94
      vy *= 0.94
      apply()
      if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) raf = requestAnimationFrame(glide)
    }
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      cancelAnimationFrame(raf)
      down = true
      moved.current = false
      sx = lx = e.clientX
      sy = ly = e.clientY
      vx = vy = 0
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      if (!moved.current && Math.hypot(e.clientX - sx, e.clientY - sy) > 5) {
        moved.current = true
        el.setPointerCapture(e.pointerId)
        el.classList.add('is-dragging')
      }
      if (!moved.current) return
      vx = e.clientX - lx
      vy = e.clientY - ly
      ox += vx
      oy += vy
      lx = e.clientX
      ly = e.clientY
      apply()
    }
    const onUp = () => {
      if (!down) return
      down = false
      el.classList.remove('is-dragging')
      if (moved.current && !reduce) raf = requestAnimationFrame(glide)
      // ignore the click that follows a drag, then re-arm
      setTimeout(() => (moved.current = false), 0)
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      ox -= e.deltaX
      oy -= e.deltaY
      apply()
    }

    apply()
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('wheel', onWheel)
    }
  }, [pitch, gap])

  const tiles = []
  const top = origin.yb * Y_BUCKET - Y_MARGIN
  const bottom = origin.yb * Y_BUCKET + view.h + Y_BUCKET + Y_MARGIN
  for (let c = origin.c; c < origin.c + cols + 3; c++) {
    const r = mod(c * ROT, N)
    const phase = PHASE[mod(c, PHASE.length)] * (total / N)
    const x = c * pitch + gap / 2
    for (let q = Math.floor((top - phase) / total); q <= Math.floor((bottom - phase) / total); q++) {
      for (let j = 0; j < N; j++) {
        const item = items[(j + r) % N]
        const h = tw / item.aspect
        const y = phase + q * total + pref[r][j]
        if (y + h < top || y > bottom) continue
        tiles.push(<Tile key={`${c},${q},${j}`} item={item} x={x} y={y} w={tw} h={h} moved={moved} />)
      }
    }
  }

  return (
    <div ref={root} className="wc">
      <div className="wc-zoom">
        <div ref={layer} className="wc-layer">
          {tiles}
        </div>
      </div>
    </div>
  )
}
