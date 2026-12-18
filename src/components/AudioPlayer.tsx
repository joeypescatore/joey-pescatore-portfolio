import { useCallback, useEffect, useRef, useState } from 'react'
import { PopText } from './PopText'
import './AudioPlayer.css'

const SPEEDS = [1, 1.25, 1.5, 2]

function clock(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function AudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const waveRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const draggingRef = useRef(false)
  const lastSecondRef = useRef(-1)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)

  // The progress line is painted straight onto the element every frame so
  // playback stays smooth without re-rendering React 60 times a second;
  // React state only updates when the displayed second changes.
  const paint = useCallback((t: number, total: number) => {
    if (fillRef.current && total) fillRef.current.style.width = `${Math.min(100, (t / total) * 100)}%`
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame = 0
    const tick = () => {
      const audio = audioRef.current
      if (audio && !draggingRef.current) {
        paint(audio.currentTime, audio.duration)
        const second = Math.floor(audio.currentTime / audio.playbackRate)
        if (second !== lastSecondRef.current) {
          lastSecondRef.current = second
          setTime(audio.currentTime)
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, paint])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) void audio.play()
    else audio.pause()
  }

  const seekTo = useCallback(
    (clientX: number) => {
      const audio = audioRef.current
      const wave = waveRef.current
      if (!audio || !wave || !duration) return
      const rect = wave.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      audio.currentTime = ratio * duration
      paint(ratio * duration, duration)
      setTime(ratio * duration)
    },
    [duration, paint],
  )

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
    setSpeed(next)
    if (audioRef.current) audioRef.current.playbackRate = next
  }

  // Times are real listening time, so they shrink as the speed goes up.
  const shownTime = time / speed
  const shownDuration = duration / speed

  return (
    <div className={`audio-player${playing ? ' is-playing' : ''}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration)
          paint(e.currentTarget.currentTime, e.currentTarget.duration)
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setTime(0)
          paint(0, 1)
        }}
      />

      <button
        type="button"
        className="audio-play"
        onClick={toggle}
        aria-label={playing ? 'Pause' : 'Play article audio'}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <rect x="6" y="5" width="4.2" height="14" rx="1.4" fill="currentColor" />
            <rect x="13.8" y="5" width="4.2" height="14" rx="1.4" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path
              d="M8 5.6c0-1 1.1-1.6 1.9-1.1l9.2 6.4c.7.5.7 1.6 0 2.1l-9.2 6.4c-.8.5-1.9-.1-1.9-1.1V5.6z"
              fill="currentColor"
            />
          </svg>
        )}
      </button>

      <span className="audio-time">{clock(shownTime)}</span>

      <div
        ref={waveRef}
        className="audio-track"
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(time)}
        aria-valuetext={`${clock(shownTime)} of ${clock(shownDuration)}`}
        onPointerDown={(e) => {
          draggingRef.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          seekTo(e.clientX)
        }}
        onPointerMove={(e) => draggingRef.current && seekTo(e.clientX)}
        onPointerUp={() => (draggingRef.current = false)}
        onPointerCancel={() => (draggingRef.current = false)}
        onKeyDown={(e) => {
          const audio = audioRef.current
          if (!audio) return
          if (e.key === 'ArrowRight') audio.currentTime = Math.min(duration, audio.currentTime + 5)
          if (e.key === 'ArrowLeft') audio.currentTime = Math.max(0, audio.currentTime - 5)
          if (e.key === ' ') {
            e.preventDefault()
            toggle()
          }
          paint(audio.currentTime, duration)
          setTime(audio.currentTime)
        }}
      >
        <span className="audio-track-line">
          <span ref={fillRef} className="audio-track-fill" />
        </span>
      </div>

      {/* Only the total and the speed animate, and only when the speed changes. */}
      <span className="audio-time audio-time-total">
        <PopText>{clock(shownDuration)}</PopText>
      </span>

      <button type="button" className="audio-speed" onClick={cycleSpeed} aria-label="Playback speed">
        <PopText>{`${speed}×`}</PopText>
      </button>
    </div>
  )
}
