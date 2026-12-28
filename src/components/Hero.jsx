import { useContext, useEffect, useRef } from 'react'
import handLeft from '../assets/hand-left.webp'
import handRight from '../assets/hand-right.webp'
import { useClub } from '../hooks/useClub'
import { Ready } from '../hooks/useReveal'
import { ALL, DAYS, firstDay, free, nice, today } from '../lib/calendar'
import { startHands } from '../lib/hands'
import { RM } from '../lib/motion'
import HashLink from './HashLink'
import Icon, { Spark } from './Icon'
import Reveal, { Lines } from './Reveal'

const SPARK_START = RM ? undefined : { transform: 'scale(0)' }

function nextFree() {
  const day = DAYS.find((d) => d >= firstDay() && free(d, ALL))
  return day ? `All four groups next free: ${day === today() ? 'today' : nice(day)}` : 'Club calendar'
}

export default function Hero() {
  const { openTier } = useClub()
  const ready = useContext(Ready)
  const hero = useRef(null)
  const stage = useRef(null)
  const left = useRef(null)
  const right = useRef(null)
  const canvas = useRef(null)
  const spark = useRef(null)

  useEffect(() => {
    if (!ready) return
    startHands({
      stage: stage.current,
      cv: canvas.current,
      im: [left.current, right.current],
      spk: spark.current,
      hero: hero.current,
    })
  }, [ready])

  return (
    <section className="hero" id="home" ref={hero}>
      <div className="shell hg">
        <div className="hl">
          <Lines as="h1" hero text={['We build systems,', 'not just demos']} stagger={120} delay={250} />
          <Reveal as="p" hero y={10} d={650}>
            Making AI dependable in the real world. A club for curious, <span>self-driven</span> students who want to
            explore deeper and experiment boldly.
          </Reveal>
          <Reveal className="cta" hero y={10} d={750}>
            <button className="pill" onClick={() => openTier(0)}>
              Start as an Explorer
              <b>
                <Icon name="arrow" />
              </b>
            </button>
            <HashLink className="pill o n" to="calendar">
              Club calendar
            </HashLink>
          </Reveal>
        </div>
        {/* the canvas draws the hands; the images are its source, and what shows with reduced motion */}
        <div className={`stage${RM ? '' : ' cv'}`} ref={stage} aria-hidden="true">
          <Reveal className="wm" hero y={20} d={300}>
            AIML
          </Reveal>
          <img className="a" ref={left} src={handLeft} alt="" />
          <img className="b" ref={right} src={handRight} alt="" />
          <canvas ref={canvas} />
          <span className="spark" ref={spark} style={SPARK_START}>
            <Spark />
          </span>
        </div>
      </div>
      <Reveal className="bar" hero y={0} d={900}>
        <div className="shell">
          <span>Everyone starts at 0 points</span>
          <HashLink to="calendar">{nextFree()}</HashLink>
          <span>Scroll to explore ↓</span>
        </div>
      </Reveal>
    </section>
  )
}
