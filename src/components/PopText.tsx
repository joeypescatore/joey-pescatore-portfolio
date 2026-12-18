import { useState } from 'react'
import './PopText.css'

/**
 * transitions.dev "Number pop-in": when the text changes, every character
 * re-enters from below with a blur and a slight overshoot, and the last two
 * characters trail behind. Nothing animates on first render.
 */
export function PopText({ children }: { children: string }) {
  const [state, setState] = useState({ text: children, turn: 0 })
  if (children !== state.text) setState({ text: children, turn: state.turn + 1 })

  const chars = Array.from(state.text)
  return (
    <span className={`t-digit-group${state.turn > 0 ? ' is-animating' : ''}`} aria-label={state.text}>
      {chars.map((ch, i) => (
        <span
          // a new key each change remounts the span, which replays the animation
          key={`${state.turn}-${i}`}
          className="t-digit"
          aria-hidden="true"
          data-stagger={i === chars.length - 2 ? 1 : i === chars.length - 1 ? 2 : undefined}
        >
          {ch}
        </span>
      ))}
    </span>
  )
}
