// Shared helpers
export const R = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const cl = (v) => Math.max(0, Math.min(1, v))
export const es = (v) => v * v * (3 - 2 * v)

// Runs fn(t) for t in 0..1 over D ms, then calls done()
export function run(D, fn, done) {
  const t0 = performance.now()
  ;(function s(now) {
    const t = cl((now - t0) / D)
    fn(t)
    if (t < 1) requestAnimationFrame(s)
    else if (done) done()
  })(t0)
}
