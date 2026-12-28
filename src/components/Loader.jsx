import { useEffect, useRef, useState } from 'react'
import { RM, clamp } from '../lib/motion'
import { lock, unlock } from '../lib/scroll'
import Brand from './Brand'

// Opening screen. Calls onDone once it has slid away.
export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [out, setOut] = useState(false)
  const done = useRef(onDone)

  useEffect(() => {
    let raf, leave, safety
    const finish = () => {
      unlock()
      done.current()
    }
    lock()
    if (RM) {
      leave = setTimeout(finish)
      return () => clearTimeout(leave)
    }
    const t0 = performance.now()
    const slideAway = () => {
      if (leave) return
      cancelAnimationFrame(raf)
      setPct(100)
      setOut(true)
      leave = setTimeout(finish, 650)
    }
    const step = (t) => {
      const x = clamp((t - t0) / 1300)
      setPct(Math.round((x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2) * 100))
      if (x < 1) raf = requestAnimationFrame(step)
      else slideAway()
    }
    raf = requestAnimationFrame(step)
    safety = setTimeout(slideAway, 2600) // background tabs don't get animation frames
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(leave)
      clearTimeout(safety)
    }
  }, [])

  return (
    <div id="load" className={out ? 'out' : undefined} role="status" aria-label="Loading">
      <div className="lc">
        <span className="brand">
          <Brand />
        </span>
        <p>Building systems, not just demos.</p>
      </div>
      <div className="lp" aria-hidden="true">
        <i>
          <i style={{ width: `${pct}%` }} />
        </i>
        <span>
          Loading<b>{String(pct).padStart(3, '0')}</b>
        </span>
      </div>
    </div>
  )
}
