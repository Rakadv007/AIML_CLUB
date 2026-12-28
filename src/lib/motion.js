// Shared motion helpers
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches
export const clamp = (v) => Math.max(0, Math.min(1, v))
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Runs fn(elapsed ms) every frame until it returns false. Returns a cancel function.
export function frames(fn) {
  let t0, id
  const step = (now) => {
    t0 ??= now
    if (fn(now - t0) !== false) id = requestAnimationFrame(step)
  }
  id = requestAnimationFrame(step)
  return () => cancelAnimationFrame(id)
}
