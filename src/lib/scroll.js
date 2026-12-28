// Smooth scrolling (Lenis), scroll locking and the root size on very wide screens
import Lenis from 'lenis'
import { RM } from './motion'

let lenis = null
let locks = 0

export function startSmoothScroll() {
  if (RM || lenis) return
  lenis = new Lenis({ smoothWheel: true })
  if (locks) lenis.stop()
  const frame = (t) => {
    lenis.raf(t)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

// The page stays still while the loader or a dialog is open
export function lock() {
  locks++
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}
export function unlock() {
  locks = Math.max(0, locks - 1)
  if (locks) return
  lenis?.start()
  document.documentElement.style.overflow = ''
}

export const resizeScroll = () => lenis?.resize()

export function toY(y, now) {
  if (lenis) lenis.scrollTo(y, { immediate: !!now, force: true })
  else scrollTo({ top: y, behavior: now || RM ? 'instant' : 'smooth' })
}

// Above 1920px the root font size grows with the window
export function startAdaptiveGrid() {
  const grid = () => {
    const s = 16 - (16 * (((1920 - innerWidth) / 1920) * 100 * 0.6666)) / 100
    const h = document.documentElement.style
    if (s > 16) h.fontSize = s + 'px'
    else h.removeProperty('font-size')
  }
  grid()
  addEventListener('resize', grid)
}
