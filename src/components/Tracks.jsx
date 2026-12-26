import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { TR } from '../data/tracks'
import { R, es, run } from '../lib'

// Radial reveal mask: colour spreads from the clicked circle
const mk = (el, cx, cy, r) => {
  const q = Math.max(0, r)
  el.style.webkitMaskImage = el.style.maskImage = `radial-gradient(circle at ${cx}px ${cy}px,#000 ${q}px,transparent ${q + 60}px)`
}

const Slot = ({ a, b }) => <div><span>{a}</span><b>{b}</b></div>

function TrackDetail({ T, i, onBack }) {
  return (
    <>
      <button className="bk2" onClick={onBack}>← Back to tracks</button>
      <p className="kk" style={{ marginTop: '18px' }}>Track {i + 1}</p>
      <h3>{T.n}</h3>
      <div className="chips">{T.roles.map((x) => <span key={x}>{x}</span>)}</div>
      <div className="blk"><h4>Core foundation</h4><p>{T.core}</p></div>
      <div className="blk"><h4>Curriculum overview · Foundation &amp; Practitioner</h4><p>{T.cur}</p></div>
      <div className="stg">
        <div className="sh"><span>Foundation stage</span><b>500 → 1,250 pts</b></div>
        <div className="syl">Foundation stage syllabus: to be provided.</div>
        <div className="slots">
          {[...Array(8)].map((_, n) => <Slot key={n} a={`Task ${String(n + 1).padStart(2, '0')} · to be defined`} b="50 pts" />)}
        </div>
        <p className="note">Plus 2 Marathons / Hackathons × 175 pts = 350 pts.</p>
      </div>
      <div className="stg">
        <div className="sh"><span>Practitioner stage</span><b>1,250 → 2,000 pts</b></div>
        <div className="syl">Practitioner stage syllabus: to be provided.</div>
        <div className="slots">
          <Slot a="Tech Conference / Workshop / Summit · active role" b="150 pts" />
          <Slot a="Tech Conference / Workshop / Summit · active role" b="150 pts" />
          <Slot a="Real-World Applied Project" b="400 pts" />
        </div>
      </div>
      <div className="blk">
        <h4>Where this leads</h4>
        <p>Target roles: {T.roles.join(' and ')}. Beyond Practitioner, Expert members (2,000+ pts) are eligible to stand for Club Lead and are connected with the college's finest professors to prepare for national and international competitions.</p>
      </div>
    </>
  )
}

export default function Tracks() {
  const tkc = useRef(), tri = useRef(), tb2 = useRef(), tdt = useRef(), tO = useRef(null)
  const [sel, setSel] = useState(null)
  const [on, setOn] = useState(false)

  function openTrack(i, el) {
    if (tO.current) return
    flushSync(() => setSel(i))
    const kr = tkc.current.getBoundingClientRect(), cr = el.getBoundingClientRect()
    const cx = cr.left + cr.width / 2 - kr.left, cy = cr.top + cr.height / 2 - kr.top
    const H = Math.max(tdt.current.scrollHeight, kr.height), Rm = Math.hypot(kr.width, H) + 80
    tO.current = { cx, cy, Rm }
    tb2.current.style.background = TR[i].g
    tb2.current.style.opacity = 1
    mk(tb2.current, cx, cy, 0)
    tkc.current.style.height = kr.height + 'px'
    flushSync(() => setOn(true))
    void tkc.current.offsetWidth
    tkc.current.style.height = H + 'px'
    run(R ? 1 : 480, (t) => mk(tb2.current, cx, cy, es(t) * Rm))
    scrollTo({ top: scrollY + kr.top - 80, behavior: R ? 'auto' : 'smooth' })
  }

  function closeTrack() {
    if (!tO.current) return
    const { cx, cy, Rm } = tO.current
    setOn(false)
    tkc.current.style.height = tri.current.offsetHeight + 'px'
    run(R ? 1 : 380, (t) => mk(tb2.current, cx, cy, (1 - es(t)) * Rm), () => {
      tb2.current.style.opacity = 0
      tkc.current.style.height = ''
      tO.current = null
    })
  }

  useEffect(() => {
    const onResize = () => { if (tO.current) tkc.current.style.height = tdt.current.scrollHeight + 'px' }
    const onKey = (e) => { if (e.key === 'Escape') closeTrack() }
    addEventListener('resize', onResize)
    addEventListener('keydown', onKey)
    return () => { removeEventListener('resize', onResize); removeEventListener('keydown', onKey) }
  }, [])

  return (
    <section className="sec" id="tracks">
      <p className="kk">Tracks</p>
      <h2>Three engineering tracks after Explorer</h2>
      <p className="lead">On reaching the Foundation stage, members choose the track that fits what they discovered while exploring. Select a circle to see the full track.</p>
      <div className={'tkc' + (on ? ' on' : '')} id="tkc" ref={tkc}>
        <div className="tri" id="tri" ref={tri}>
          {TR.map((t, i) => (
            <button key={t.n} className="cc" style={{ '--c': t.c }} data-i={i} onClick={(e) => openTrack(i, e.currentTarget)}>
              <small>TRACK {i + 1}</small><b>{t.n}</b>
            </button>
          ))}
        </div>
        <div className="tbg2" ref={tb2}></div>
        <div className="tdt" ref={tdt}>
          {sel !== null && <TrackDetail T={TR[sel]} i={sel} onBack={closeTrack} />}
        </div>
      </div>
    </section>
  )
}
