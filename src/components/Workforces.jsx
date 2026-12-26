import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { WF } from '../data/workforces'
import { R, cl } from '../lib'

// Circular deck of glass cards. The wheel (over the card band), drag/swipe or arrow keys rotate it;
// everywhere else the page scrolls normally. Clicking a card slides it right with a blue ripple.
export default function Workforces() {
  const lane = useRef(), stk = useRef(), ring = useRef(), fc = useRef(), rip = useRef()
  const [sel, setSel] = useState(null)
  const [wfopen, setWfopen] = useState(false)
  const st = useRef({ rc: 0, rt: 0, open: false, wi: -1, snapT: 0, drag: null, moved: false }).current
  const N = WF.length, S = 360 / N

  const cards = () => [...ring.current.children]
  const geo = () => {
    const sr = stk.current.getBoundingClientRect(), m = innerWidth < 720
    const w = m ? Math.min(innerWidth * 0.42, 200) : Math.min(280, innerWidth * 0.22), h = (w * 4) / 3
    return { sr, w, h, l: m ? sr.width / 2 - w / 2 : sr.width * 0.8 - w / 2, t: m ? sr.height * 0.07 : (sr.height - h) / 2 }
  }
  const place = (l, t, w, h) => {
    const s = fc.current.style
    s.left = l + 'px'; s.top = t + 'px'; s.width = w + 'px'; s.height = h + 'px'
  }

  function openWF(i) {
    if (st.open) return
    st.open = true; st.wi = i
    const g = geo(), r = cards()[i].getBoundingClientRect(), f = fc.current
    flushSync(() => setSel(i))
    f.style.transition = 'none'
    place(r.left - g.sr.left, r.top - g.sr.top, r.width, r.height)
    f.style.opacity = 1; f.style.pointerEvents = 'auto'
    void f.offsetWidth
    f.style.transition = ''
    place(g.l, g.t, g.w, g.h)
    ring.current.style.opacity = 0; ring.current.style.pointerEvents = 'none'
    const rp = rip.current
    rp.style.left = g.l + g.w / 2 + 'px'; rp.style.top = g.t + g.h / 2 + 'px'
    rp.classList.remove('go'); void rp.offsetWidth; rp.classList.add('go')
    setWfopen(true)
  }

  function closeWF() {
    if (!st.open || st.wi < 0) return
    setWfopen(false)
    ring.current.style.opacity = 1
    const g = geo(), r = cards()[st.wi].getBoundingClientRect()
    place(r.left - g.sr.left, r.top - g.sr.top, r.width, r.height)
    setTimeout(() => {
      fc.current.style.opacity = 0; fc.current.style.pointerEvents = 'none'
      st.open = false; st.wi = -1; ring.current.style.pointerEvents = ''
    }, R ? 10 : 950)
  }

  useEffect(() => {
    const spin = (d) => { st.rt += d; clearTimeout(st.snapT); st.snapT = setTimeout(() => { st.rt = Math.round(st.rt / S) * S }, 150) }
    const band = (y) => {
      const r = lane.current.getBoundingClientRect(), m = r.top + r.height / 2, k = ring.current.offsetHeight * 0.6
      return y > m - k && y < m + k
    }
    const onWheel = (e) => {
      if (st.open || !lane.current.contains(e.target) || !band(e.clientY)) return
      e.preventDefault(); spin((e.deltaY + e.deltaX) * 0.3)
    }
    const onDown = (e) => { if (st.open) return; st.drag = e.clientX; st.moved = false }
    const onMove = (e) => {
      if (st.drag === null) return
      const d = e.clientX - st.drag
      if (Math.abs(d) > 6) st.moved = true
      if (st.moved) { spin(-d * 0.25); st.drag = e.clientX }
    }
    const onUp = () => { st.drag = null; setTimeout(() => (st.moved = false), 60) }
    const onKey = (e) => { if (e.key === 'Escape') closeWF() }
    const stkEl = stk.current
    addEventListener('wheel', onWheel, { passive: false })
    stkEl.addEventListener('pointerdown', onDown)
    addEventListener('pointermove', onMove)
    addEventListener('pointerup', onUp)
    addEventListener('keydown', onKey)

    let raf
    const loop = () => {
      const vh = innerHeight, lr = lane.current.getBoundingClientRect(), fd = cl((vh - lr.top) / (vh * 0.7))
      stk.current.style.opacity = fd
      stk.current.style.transform = `translateY(${(1 - fd) * 50}px)`
      st.rc += (st.rt - st.rc) * (R ? 1 : 0.1)
      const Z = Math.max(innerWidth * 0.31, ring.current.offsetWidth * 0.9) / Math.sin((S * Math.PI) / 180)
      ring.current.style.transform = `translateZ(${-Z}px)`
      cards().forEach((c, i) => {
        const a = (((i * S - st.rc) % 360) + 540) % 360 - 180, o = cl((S * 1.5 - Math.abs(a)) / (S * 0.5))
        c.style.transform = `rotateY(${a}deg) translateZ(${Z}px)`
        c.style.opacity = o
        c.classList.toggle('on', Math.abs(a) < S / 2)
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('wheel', onWheel)
      stkEl.removeEventListener('pointerdown', onDown)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      removeEventListener('keydown', onKey)
    }
  }, [])

  const W = sel !== null ? WF[sel] : null

  return (
    <section className="lane" id="wf" ref={lane}>
      <div className={'stick' + (wfopen ? ' wfopen' : '')} id="stk" ref={stk}>
        <div className="wfh">
          <h2>Workforces</h2>
          <p>Peer-led paths into emerging AI domains. Scroll over the cards, click one to explore.</p>
        </div>
        <div className="ring" id="ring" ref={ring}>
          {WF.map((w, i) => (
            <div
              className="gcard" key={w.s} tabIndex={0} role="button"
              onClick={() => { if (!st.moved) openWF(i) }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWF(i) } }}
            >
              <h3>{w.s}</h3>
            </div>
          ))}
        </div>
        <div className="gcard fc on" id="fc" ref={fc} onClick={closeWF}><h3>{W && W.s}</h3></div>
        <div className="rip" id="rip" ref={rip}><i></i><i></i><i></i></div>
        <div className="wfp" id="wfp">
          <p className="kk">Workforce</p>
          <h2>{W && W.n}</h2>
          <p className="tg">{W && W.t}</p>
          <p>{W && W.d}</p>
          <ul>{W && W.k.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="fm">Formed by 5+ members · Preparation window and readiness check · Dedicated weekly slots · About a month for an Expert-approved team project</p>
          <button className="bk" onClick={closeWF}>← Back to workforces</button>
        </div>
      </div>
    </section>
  )
}
