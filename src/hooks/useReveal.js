import { createContext, useContext, useEffect, useState } from 'react'

// True once the loader has gone and the page may start its reveals
export const Ready = createContext(false)

const callbacks = new WeakMap()
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      callbacks.get(e.target)?.()
    }),
  { rootMargin: '0px 0px -8% 0px' },
)

// Returns true from the first time the element is on screen.
// Hero elements don't wait for that: they start as soon as the page is ready.
export function useReveal(ref, hero = false) {
  const ready = useContext(Ready)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ready || hero) return
    const el = ref.current
    callbacks.set(el, () => setSeen(true))
    io.observe(el)
    return () => io.unobserve(el)
  }, [ready, hero, ref])
  return hero ? ready : seen
}
