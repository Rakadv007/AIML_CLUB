import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ADV } from '../data/advancements'
import { R, cl, es, run } from '../lib'

// Left-to-right reveal mask used for the coloured tasks rectangle
const wipe = (el, e) => {
  const f = 14
  el.style.webkitMaskImage = el.style.maskImage =
    e >= 1 ? 'none' : `linear-gradient(to right,#000 ${e * (100 + f) - f}%,transparent ${e * (100 + f)}%)`
}

function Slot({ k }) {
  if (k === null) return null
  if (k < 0) return <h3>Advancements</h3>
  return (
    <>
      <img src={ADV[k].i} alt="" />
      <h3>{ADV[k].n}</h3>
    </>
  )
}

export default function Advancements() {
  const lad = useRef(), lst = useRef(), rcEl = useRef(), t0 = useRef(), t1 = useRef(), s0 = useRef(), s1 = useRef()
  const pnl = useRef(), tray = useRef(), tbg = useRef(), tcont = useRef(), tg = useRef()
  const [slots, setSlots] = useState([-1, null]) // content of the two cross-fading slots
  const [pidx, setPidx] = useState(null) // advancement shown in the side panel
  const [opened, setOpened] = useState(false)
  const [tasksOn, setTasksOn] = useState(false)
  const [trayOn, setTrayOn] = useState(false)
  const [tasksFor, setTasksFor] = useState(null)
  const S = useRef({ lv: -1, tf: 0, sf: 0, busy: false, tk: false }).current

  // Fade/slide the pinned stage in as the section approaches
  useEffect(() => {
    s1.current.style.opacity = 0
    let raf
    const loop = () => {
      const vh = innerHeight, qr = lad.current.getBoundingClientRect(), qi = cl((vh - qr.top) / (vh * 0.7)), l = lst.current
      l.style.opacity = qi
      l.style.transform = `translateY(${(1 - qi) * 50}px)`
      l.style.pointerEvents = qi > 0.9 ? 'auto' : 'none'
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  // Colour release (old tint leaves evenly), colour fill from the centre, name and icon dissolve
  function go(next) {
    S.busy = true
    const T = [t0.current, t1.current], SL = [s0.current, s1.current]
    const od = T[S.tf], nw = T[1 - S.tf], os = SL[S.sf], ns = SL[1 - S.sf]
    const has = S.lv >= 0, D = R ? 1 : 1300
    let sw = false
    flushSync(() => setSlots((a) => { const b = [...a]; b[1 - S.sf] = next; return b }))
    nw.style.background = ADV[next].g
    nw.style.boxShadow = `0 0 70px ${ADV[next].c}77`
    nw.style.opacity = 0
    const dz = [...pnl.current.querySelectorAll('.dz')]
    run(D, (t) => {
      const a = has ? 0.5 : 0, p1 = has ? cl(t / 0.5) : 1, p2 = cl((t - a) / (1 - a)), e2 = es(p2), cp = es(cl((t - 0.25) / 0.55))
      od.style.opacity = 0.8 * (1 - es(p1)); od.style.transform = `scale(${1 + 0.1 * es(p1)})`; od.style.filter = `blur(${es(p1) * 8}px)`
      if (p2 > 0) {
        const r = 114 * e2, f = 14 * Math.min(1, e2 * 8)
        nw.style.webkitMaskImage = nw.style.maskImage = `radial-gradient(circle at 50% 50%,#000 ${r}%,transparent ${r + f}%)`
        nw.style.opacity = 0.8
      }
      os.style.opacity = 1 - cp; os.style.filter = `blur(${cp * 8}px)`
      ns.style.opacity = cp; ns.style.filter = `blur(${(1 - cp) * 8}px)`
      const ow = t < 0.4 ? 1 - t / 0.4 : t < 0.55 ? 0 : (t - 0.55) / 0.45
      if (!sw && (t >= 0.4 || !has)) { flushSync(() => setPidx(next)); sw = true }
      dz.forEach((z) => { z.style.opacity = has ? ow : 1; z.style.filter = has ? `blur(${(1 - ow) * 6}px)` : 'none' })
    }, () => {
      od.style.opacity = 0; od.style.transform = ''; od.style.filter = ''
      nw.style.webkitMaskImage = nw.style.maskImage = 'none'
      os.style.opacity = 0; os.style.filter = ''; ns.style.filter = ''
      S.tf = 1 - S.tf; S.sf = 1 - S.sf; S.lv = next; S.busy = false
    })
  }

  const openIt = () => { if (opened) return; setOpened(true); go(0) }

  // Tasks: coloured long rectangle spreads, the card wipes right like a cloth, tasks slide out from under each other
  function openTasks() {
    if (S.tk || S.busy || S.lv < 0) return
    S.tk = true
    const r = ADV[S.lv]
    flushSync(() => { setTasksFor(S.lv); setTrayOn(true); setTasksOn(true) })
    const it = [...tg.current.children], cols = getComputedStyle(tg.current).gridTemplateColumns.split(' ').length
    it.forEach((el, i) => {
      el.style.zIndex = 100 - i
      el.style.setProperty('--fx', i % cols ? 'calc(-100% - 14px)' : '0px')
      el.style.setProperty('--fy', i % cols === 0 && i >= cols ? 'calc(-100% - 14px)' : '0px')
      el.style.transitionDelay = (R ? 0 : 140 + i * 36) + 'ms'
    })
    tbg.current.style.background = r.g
    tray.current.style.opacity = 1
    wipe(tbg.current, 0)
    tcont.current.style.clipPath = 'inset(0 100% 0 0)'
    const L = lst.current.getBoundingClientRect(), tr = tray.current.getBoundingClientRect(), cb = rcEl.current.getBoundingClientRect()
    const w = cb.width, x0 = cb.left + w / 2 - L.left, x1 = L.width + w / 2 + 30, trr = tr.right - L.left
    rcEl.current.style.transition = 'none'
    void tg.current.offsetWidth
    it.forEach((el) => el.classList.add('in'))
    run(R ? 1 : 650, (t) => {
      const x = x0 + (x1 - x0) * es(t)
      rcEl.current.style.left = x + 'px'
      tcont.current.style.clipPath = `inset(0 ${cl((trr - (x - w / 2)) / tr.width) * tr.width}px 0 0)`
      wipe(tbg.current, es(cl(t / 0.55)))
    }, () => { tcont.current.style.clipPath = 'none' })
  }

  function closeTasks() {
    if (!S.tk) return
    const L = lst.current.getBoundingClientRect(), tr = tray.current.getBoundingClientRect(), w = rcEl.current.offsetWidth
    const x0 = parseFloat(rcEl.current.style.left) || L.width + w / 2 + 30
    const x1 = L.width * (innerWidth < 720 ? 0.5 : 0.27), trr = tr.right - L.left
    ;[...tg.current.children].forEach((el) => { el.style.transitionDelay = '0ms'; el.classList.remove('in') })
    run(R ? 1 : 520, (t) => {
      const x = x0 + (x1 - x0) * es(t)
      rcEl.current.style.left = x + 'px'
      tcont.current.style.clipPath = `inset(0 ${cl((trr - (x - w / 2)) / tr.width) * tr.width}px 0 0)`
      wipe(tbg.current, 1 - es(cl((t - 0.3) / 0.7)))
    }, () => {
      tray.current.style.opacity = 0
      setTrayOn(false); setTasksOn(false)
      tcont.current.style.clipPath = ''
      rcEl.current.style.left = ''
      void rcEl.current.offsetWidth
      rcEl.current.style.transition = ''
      S.tk = false
    })
  }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeTasks() }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const r = pidx !== null ? ADV[pidx] : null
  const T = tasksFor !== null ? ADV[tasksFor] : null

  return (
    <section className={'ladder' + (opened ? ' open' : '') + (tasksOn ? ' tasks' : '')} id="ladder" ref={lad}>
      <div className="lstick" ref={lst}>
        <div
          className={'gcard rc' + (opened ? ' open' : '')} id="rc" ref={rcEl} role="button" tabIndex={0}
          aria-label="Advancements, open to explore the roles" onClick={openIt}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt() } }}
        >
          <div className="tint" ref={t0}></div><div className="tint" ref={t1}></div>
          <div className="slot" ref={s0}><Slot k={slots[0]} /></div>
          <div className="slot" ref={s1}><Slot k={slots[1]} /></div>
          <small className="hint">Tap to explore</small>
        </div>

        <div className="panel" id="panel" ref={pnl} style={r ? { '--c': r.c } : undefined}>
          <div className="lvl dz">{r && `LEVEL ${pidx + 1} OF 4`}</div>
          <div className="pname">
            <h2 className="dz">{r && r.n}</h2>
            <button className="tkb" onClick={openTasks}>Tasks</button>
          </div>
          <div className="stats dz">
            <div><small>Starts at</small><b>{r && r.s}</b></div>
            <div><small>Points awarded</small><b>{r && r.a}</b></div>
          </div>
          <ul className="req dz">{r && r.req.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="pv dz" style={r ? { display: r.pv ? '' : 'none' } : undefined}>{r && r.pv}</p>
          <div className="ctl">
            <div className="dots">
              {ADV.map((_, i) => (
                <i key={i} className={i === pidx ? 'on' : ''}
                   onClick={() => { if (!S.busy && S.lv >= 0 && !S.tk && i !== S.lv) go(i) }}></i>
              ))}
            </div>
            <button className="up" aria-label="Next advancement"
                    onClick={() => { if (!S.busy && S.lv >= 0 && !S.tk) go((S.lv + 1) % 4) }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className={'tray' + (trayOn ? ' on' : '')} ref={tray}>
          <div className="tbg" ref={tbg}></div>
          <div className="tcont" ref={tcont}>
            <div className="thd">
              <div><small>{T && `${T.n.toUpperCase()} · TASKS`}</small><h3>{T && T.th}</h3></div>
              <button className="bk2" onClick={closeTasks}>← Back</button>
            </div>
            <div className="tg2" ref={tg}>
              {T && T.tasks.map((t, i) => (
                <div key={tasksFor + '-' + i} className={'tt' + (t[2] ? '' : ' big')}>
                  <small>{t[0]}</small><span>{t[1]}</span>{t[2] ? <em>{t[2]}</em> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
