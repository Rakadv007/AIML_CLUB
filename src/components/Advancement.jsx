import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { TIERS } from '../data/tiers'
import { useReveal } from '../hooks/useReveal'
import { dissolve } from '../lib/dissolve'
import { RM, wait } from '../lib/motion'
import { resizeScroll, toY } from '../lib/scroll'
import Reveal, { Lines } from './Reveal'
import { CardFace, TierDetails } from './TierPanel'

const EASE = 'cubic-bezier(.65,0,.2,1)'
const SWEEP = 'cubic-bezier(.4,.1,.5,.95)'
const small = () => innerWidth < 768

const play = (el, keyframes, ms, easing = EASE) =>
  RM ? Promise.resolve() : el.animate(keyframes, { duration: ms, easing, fill: 'both' }).finished.catch(() => {})
const stopAll = (el) => el.getAnimations().forEach((a) => a.cancel())

const TierCard = forwardRef(function TierCard({ index, settled, onOpen }, li) {
  const own = useRef(null)
  const seen = useReveal(own)
  return (
    <li
      ref={(el) => {
        own.current = el
        li(el)
      }}
      className={`rv${seen || settled ? ' in' : ''}`}
      style={{ '--y': '48px', '--d': `${(index % 2) * 90}ms`, transition: settled ? 'none' : undefined }}
    >
      <button className="card" onClick={onOpen}>
        <CardFace tier={TIERS[index]} />
      </button>
    </li>
  )
})

/* Click a card: it grows over the whole base area while the other three dissolve,
   then the tier's metal sweeps across with the tasks on it.
   React draws the panel's parts; the steps below move them. The ref has open(tier). */
export default forwardRef(function Advancement(_, ref) {
  const base = useRef(null)
  const list = useRef(null)
  const items = useRef([])
  const panel = useRef(null)
  const front = useRef(null)
  const face = useRef(null)
  const shine = useRef(null)

  const current = useRef(-1) // the open tier, or -1
  const busy = useRef(false) // true while something is moving
  const [settled, setSettled] = useState(false) // cards stop revealing once one was opened
  // null, or { tier, go, front: false | 'plain' | 'badge', face, sweep, phone }
  const [parts, setParts] = useState(null)
  const draw = (patch) => flushSync(() => setParts((p) => (patch ? { ...p, ...patch } : null)))

  // position of an element inside the base area
  const rect = (el) => {
    const a = el.getBoundingClientRect()
    const b = base.current.getBoundingClientRect()
    return { left: a.left - b.left + 'px', top: a.top - b.top + 'px', width: a.width + 'px', height: a.height + 'px' }
  }
  const goal = () => {
    const h = list.current.offsetHeight
    return {
      left: '0px',
      top: '0px',
      width: base.current.clientWidth + 'px',
      height: (small() ? Math.min(h, Math.round(innerHeight * 0.88)) : h) + 'px',
    }
  }

  async function show(i) {
    if (busy.current || current.current === i) return
    if (current.current >= 0) await hide(true)
    busy.current = true
    current.current = i
    flushSync(() => setSettled(true))
    const ul = list.current
    const li = items.current[i]
    const others = items.current.filter((x) => x !== li)
    const from = rect(li.querySelector('.card'))
    const to = goal()

    draw({ tier: i, go: false, front: 'plain', face: false, sweep: false, phone: small() })
    const p = panel.current
    Object.assign(p.style, from)
    ul.inert = true
    li.style.visibility = 'hidden'
    void p.offsetWidth // start the text fade from the visible state
    draw({ go: true })

    // bring the base area into view
    const b = base.current.getBoundingClientRect()
    const height = parseFloat(to.height)
    const y = Math.max(0, b.top + scrollY - Math.max(12, (innerHeight - height) / 2))
    if (small()) {
      // on phones the panel holds its place on screen while the page moves under it
      toY(y, true)
      from.top = parseFloat(from.top) + b.top - base.current.getBoundingClientRect().top + 'px'
    } else if (b.top < 0 || b.top + height > innerHeight) toY(y)

    await Promise.all([play(p, [from, to], 1050), ...others.map((x) => dissolve(x, 1000, 1))])
    ul.style.visibility = 'hidden'
    stopAll(p)
    p.removeAttribute('style')
    if (small()) {
      base.current.style.cssText = `height:${to.height};overflow:hidden`
      resizeScroll()
    }

    draw({ face: true, sweep: true, phone: small() })
    const m = face.current
    await Promise.all([
      play(
        m,
        [
          { webkitMaskPosition: '91.8% 0', maskPosition: '91.8% 0' },
          { webkitMaskPosition: '8.2% 0', maskPosition: '8.2% 0' },
        ],
        2400,
        SWEEP,
      ),
      play(
        shine.current,
        [{ transform: 'translateX(-212%) skewX(-10deg)' }, { transform: 'translateX(496%) skewX(-10deg)' }],
        2400,
        SWEEP,
      ),
      play(front.current, [{ opacity: 1 }, { opacity: 0 }], 600, 'ease'),
    ])
    stopAll(m)
    draw({ front: false, sweep: false })
    m.querySelector('h3').focus({ preventScroll: true })
    busy.current = false
  }

  // quick: put the cards straight back, because another tier is about to open
  async function hide(quick) {
    if (busy.current || current.current < 0) return
    busy.current = true
    const ul = list.current
    const li = items.current[current.current]
    const p = panel.current
    const top = p.getBoundingClientRect().top
    if (small()) {
      const h = p.offsetHeight
      base.current.style.cssText = ''
      p.style.cssText = `inset:0 0 auto;height:${h}px`
    }
    ul.style.visibility = ''
    const from = rect(p)
    const to = rect(li)
    if (small() && !quick) {
      resizeScroll()
      toY(Math.max(0, li.getBoundingClientRect().top + scrollY - 80), true)
      from.top = top - base.current.getBoundingClientRect().top + 'px'
      p.style.top = from.top
    }
    if (!RM && !quick) {
      const fade = play(face.current, [{ opacity: 1 }, { opacity: 0 }], 450, 'ease')
      draw({ front: 'badge' })
      await fade
      p.style.inset = 'auto'
      const others = items.current.filter((x) => x !== li)
      await Promise.all([play(p, [from, to], 850), ...others.map((x) => dissolve(x, 850, -1))])
    }
    items.current.forEach((x) => {
      x.style.opacity = ''
      x.style.visibility = ''
      x.querySelectorAll('.dz').forEach((c) => c.remove())
    })
    draw(null)
    ul.inert = false
    current.current = -1
    busy.current = false
    if (!quick) li.querySelector('.card').focus({ preventScroll: true })
  }

  useImperativeHandle(ref, () => ({
    // from elsewhere on the page: scroll here first
    async open(i) {
      if (!busy.current) {
        toY(base.current.getBoundingClientRect().top + scrollY - 90)
        await wait(RM ? 0 : 900)
      }
      show(i)
    },
  }))

  // everything show and hide read lives in refs, so the first render's versions stay valid
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) hide()
    }
    const onResize = () => {
      if (current.current >= 0 && !busy.current)
        base.current.style.cssText = small() ? `height:${goal().height};overflow:hidden` : ''
    }
    addEventListener('keydown', onKey)
    addEventListener('resize', onResize)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section id="advancement">
      <div className="shell sec">
        <div className="head ctr">
          <Lines className="h2" text="Advancement" />
          <Reveal as="p" className="lead">
            Four tiers, earned by doing
          </Reveal>
          <Reveal as="p" className="intro">
            Every member enters at 0 points and moves up by completing verified technical tasks, hackathons, community
            engagements and end-to-end projects. Open a tier to see its tasks.
          </Reveal>
        </div>
        <div className="base" ref={base}>
          <ul className="cards" ref={list}>
            {TIERS.map((t, i) => (
              <TierCard
                key={t.n}
                index={i}
                settled={settled}
                onOpen={() => show(i)}
                ref={(el) => {
                  items.current[i] = el
                }}
              />
            ))}
          </ul>
          {parts && (
            <div
              className={`tp mt${parts.tier}${parts.go ? ' go' : ''}`}
              role="region"
              aria-label={TIERS[parts.tier].n}
              ref={panel}
            >
              {parts.front && (
                <div className="card" aria-hidden="true" ref={front}>
                  <CardFace tier={TIERS[parts.tier]} badge={parts.front === 'badge'} />
                </div>
              )}
              {parts.face && (
                <div
                  className={`mtl${parts.sweep ? ' sw' : ''}`}
                  data-lenis-prevent={parts.phone ? '' : undefined}
                  ref={face}
                >
                  <TierDetails index={parts.tier} onBack={() => hide()} />
                </div>
              )}
              {parts.sweep && <div className="shn" ref={shine} />}
            </div>
          )}
        </div>
        <Reveal className="xp">
          <h3>What opens up at Expert</h3>
          <p>
            Experts are connected with the finest professors of the college to prepare for national and international
            competitions, along with opportunities to represent the college in them.
          </p>
        </Reveal>
      </div>
    </section>
  )
})
