import { useEffect, useRef, useState } from 'react'
import { RM, frames } from '../lib/motion'
import Reveal, { Lines } from './Reveal'

const STATS = [
  [2000, 'Points to reach Expert'],
  [4, 'Tiers of advancement'],
  [3, 'Specialized engineering tracks'],
  [400, 'Points for one real-world applied project'],
]

export default function Numbers() {
  const list = useRef(null)
  const [k, setK] = useState(RM ? 1 : 0)

  // the numbers count up the first time they are reached, then stay at their real values
  useEffect(() => {
    if (RM) return
    let stop
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return
        io.disconnect()
        stop = frames((ms) => {
          const t = Math.min(1, ms / 1800)
          setK(1 - (1 - t) ** 3)
          return t < 1
        })
      },
      { threshold: 0.5 },
    )
    io.observe(list.current)
    return () => {
      io.disconnect()
      stop?.()
    }
  }, [])

  return (
    <section aria-label="The club in numbers">
      <div className="shell">
        <Reveal className="st" y={40} s={0.99}>
          <Lines className="h2" text="By the numbers" />
          <p className="lead">The road from newcomer to Expert.</p>
          <ul ref={list}>
            {STATS.map(([n, text]) => (
              <li key={text}>
                <b>{Math.round(k * n).toLocaleString('en-US')}</b>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
