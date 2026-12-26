import { useEffect, useRef } from 'react'
import handLeft from '../assets/hand-left.webp'
import handRight from '../assets/hand-right.webp'
import { R } from '../lib'

// Two hands glide in on load, drift apart and off-screen on scroll, and return on scroll up
export default function Hero() {
  const hero = useRef(), hl = useRef(), hr = useRef()

  useEffect(() => {
    let cur = innerWidth * 0.75, raf
    const loop = () => {
      const p = Math.min(1, scrollY / (hero.current.offsetHeight * 0.7)), tgt = p * innerWidth * 0.75
      cur += (tgt - cur) * (R ? 1 : 0.05)
      hl.current.style.transform = `translateX(${-cur}px) rotate(${p * -4}deg)`
      hr.current.style.transform = `translateX(${cur}px) rotate(${p * 4}deg)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="hero" id="top" ref={hero}>
      <img className="hand l" id="hl" ref={hl} src={handLeft} alt="" />
      <img className="hand r" id="hr" ref={hr} src={handRight} alt="" />
      <div className="copy">
        <h1>Where Machines Learn<br />– and So Do We</h1>
        <p>AIML is a community for students exploring artificial intelligence and machine learning. Learn together, build real projects, and grow with every experiment.</p>
        <a className="btn" href="#how">See How It Works</a>
      </div>
      <div className="rate">
        Reviews 1,042{' '}
        <span className="stars"><b>★</b><b>★</b><b>★</b><b>★</b><b>★</b></span>{' '}
        Excellent Score
      </div>
    </div>
  )
}
