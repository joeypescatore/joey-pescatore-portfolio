import { IconArrowLeft } from '@central-icons-react/round-outlined-radius-3-stroke-2/IconArrowLeft'
import { useEffect, useId, useRef, useState } from 'react'
import type { Post, Verification } from '../data/posts'
import '@fontsource/spectral/400.css'
import '@fontsource/spectral/400-italic.css'
import { AudioPlayer } from './AudioPlayer'
import { SiteNav } from './SiteNav'
import './PostPage.css'

// Inline markup: [1] footnote refs and *italic*.
function inline(text: string) {
  return text.split(/(\[\d+\]|\*[^*]+\*)/).map((part, i) => {
    const ref = part.match(/^\[(\d+)\]$/)
    if (ref) {
      return (
        <sup key={i} className="post-footnote-ref">
          <a href={`#footnote-${ref[1]}`} id={`footnote-ref-${ref[1]}`}>{ref[1]}</a>
        </sup>
      )
    }
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

// Groups consecutive "- " lines into one list and turns "> " lines into pull quotes.
function renderBlocks(paragraphs: string[]) {
  const out: React.ReactNode[] = []
  for (let i = 0; i < paragraphs.length; i++) {
    const text = paragraphs[i]
    if (text.startsWith('- ')) {
      const items: string[] = []
      while (i < paragraphs.length && paragraphs[i].startsWith('- ')) items.push(paragraphs[i++].slice(2))
      i--
      out.push(
        <ul key={i} className="post-list">
          {items.map((item, j) => <li key={j}>{inline(item)}</li>)}
        </ul>,
      )
    } else if (text.startsWith('> ')) {
      out.push(<blockquote key={i} className="post-quote">{inline(text.slice(2))}</blockquote>)
    } else {
      out.push(<p key={i} className="post-paragraph">{inline(text)}</p>)
    }
  }
  return out
}

const BADGE_PATH =
  'M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z'

function VerifiedBadge({ verification }: { verification: Verification }) {
  // Hover (mouse) and tap-to-pin (touch) are tracked separately. A short
  // close delay stops the card flickering shut while the pointer crosses
  // the gap between the badge and the card.
  const [hovering, setHovering] = useState(false)
  const [pinned, setPinned] = useState(false)
  const open = hovering || pinned
  const pointerType = useRef('mouse')
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const uid = useId().replace(/:/g, '')
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!pinned) return
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setPinned(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [pinned])

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current) }, [])

  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setHovering(true)
  }
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setHovering(false), 140)
  }

  return (
    <span
      ref={ref}
      className={`post-badge${open ? ' is-open' : ''}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      <button
        type="button"
        className="post-badge-button"
        aria-label="AI detection scores"
        aria-expanded={open}
        onPointerDown={(e) => { pointerType.current = e.pointerType }}
        onClick={() => {
          // a mouse click shouldn't fight the hover state; only touch/keyboard pin it
          if (pointerType.current === 'mouse') return
          setPinned((v) => !v)
        }}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setPinned(true)}
        onBlur={() => setPinned(false)}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3d56a" />
              <stop offset="0.5" stopColor="#e2b719" />
              <stop offset="1" stopColor="#c9980d" />
            </linearGradient>
            <linearGradient id={`${uid}-shine`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`${uid}-shape`}>
              <path d={BADGE_PATH} />
            </clipPath>
          </defs>
          <path className="post-badge-base" d={BADGE_PATH} fill="#a3a8ae" />
          <path className="post-badge-gold" d={BADGE_PATH} fill={`url(#${uid}-gold)`} />
          <g clipPath={`url(#${uid}-shape)`}>
            <rect className="post-badge-shine" x="-8" y="-2" width="7" height="28" fill={`url(#${uid}-shine)`} />
          </g>
        </svg>
      </button>
      <span role="tooltip" className="post-badge-card">
        <span className="post-badge-scans">
          {verification.scans.map((scan) => (
            <span key={scan.name} className="post-badge-scan">
              <img src={scan.logo} alt="" width="18" height="18" />
              <span className="post-badge-scan-name">{scan.name}</span>
              <span className="post-badge-scan-score">{scan.human}% human</span>
            </span>
          ))}
        </span>
        <span className="post-badge-note">{verification.note}</span>
      </span>
    </span>
  )
}

export function PostPage({ post, onBack }: { post: Post; onBack: () => void }) {
  // the last word and the verified badge are glued together so the badge can
  // never wrap onto a line by itself; the rest of the title balances freely
  const words = post.title.split(' ')
  const lastWord = words.pop()
  return (
    <div className="post-page post-page--article">
      <SiteNav />
      <div className="post-content">
        <aside className="post-aside">
          <button type="button" className="post-back-button" onClick={onBack}>
            <IconArrowLeft size={16} />
            Back
          </button>

        </aside>

        <main className="post-main">
          <article className="post-article">
            <header className="post-header">
              <h1 className="post-title">
                {words.join(' ')}{' '}
                <span className="post-title-tail">
                  {lastWord}
                  {post.verification && <VerifiedBadge verification={post.verification} />}
                </span>
              </h1>
              <time className="post-date">{post.date}</time>
            </header>

            {post.audio && <AudioPlayer src={post.audio} />}

            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="post-section">
                {section.heading && <h2 className="post-section-heading">{section.heading}</h2>}
                {renderBlocks(section.paragraphs)}
              </section>
            ))}

            {post.footnotes && post.footnotes.length > 0 && (
              <footer className="post-footnotes">
                <ol>
                  {post.footnotes.map((footnote, index) => (
                    <li key={index} id={`footnote-${index + 1}`}>
                      <a href={footnote.href} target="_blank" rel="noopener noreferrer">
                        {footnote.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </footer>
            )}
          </article>
        </main>
      </div>
    </div>
  )
}
