import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import mark from '../assets/home/mark.svg'
import './VideoLanding.css'

// Full-bleed video landing from the Figma "Desktop - 5" frame: looping muted
// video behind a centered column — logo mark over Work / Writing / Information.
// Links aren't wired up yet (placeholders), per the design handoff.
export function VideoLanding() {
  useEffect(() => {
    document.documentElement.classList.add('vl-lock')
    // tint the iPhone status bar / Safari chrome black while the video is showing
    const meta = document.querySelector('meta[name="theme-color"]')
    const prev = meta?.getAttribute('content') ?? '#ffffff'
    meta?.setAttribute('content', '#000000')
    return () => {
      document.documentElement.classList.remove('vl-lock')
      meta?.setAttribute('content', prev)
    }
  }, [])

  // local-only style test: open /?ref to swap in public/home/ref/bg.mp4
  // (gitignored — a reference clip dropped there for preview, never shipped)
  const ref = new URLSearchParams(window.location.search).has('ref')
  return (
    <main className="vl">
      <video
        className="vl-bg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={ref ? undefined : '/home/bg-poster.jpg'}
        aria-hidden="true"
      >
        {ref ? (
          <source src="/home/ref/bg.mp4" type="video/mp4" />
        ) : (
          <>
            <source src="/home/bg.webm" type="video/webm" />
            <source src="/home/bg.mp4" type="video/mp4" />
          </>
        )}
      </video>

      <div className="vl-column">
        <img className="vl-mark" src={mark} width={40} height={43.2578} alt="" />
        <nav className="vl-nav" aria-label="Primary">
          <Link to="/work" style={{ ["--i" as string]: 0 }}>Work</Link>
          <Link to="/writing" style={{ ["--i" as string]: 1 }}>Writing</Link>
          <Link to="/information" style={{ ["--i" as string]: 2 }}>Information</Link>
        </nav>
      </div>
    </main>
  )
}
