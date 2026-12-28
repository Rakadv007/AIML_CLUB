import { RM, clamp } from './motion'

// Grain that eats a card away (dir 1) or brings it back (dir -1). The page behind is white,
// so this paints growing white noise over the card and only then hides it.
export function dissolve(li, ms, dir) {
  if (RM) return Promise.resolve()
  const c = document.createElement('canvas')
  const w = (c.width = Math.ceil((li.offsetWidth + 28) / 3))
  const h = (c.height = Math.ceil((li.offsetHeight + 28) / 3))
  const g = c.getContext('2d')
  const im = g.createImageData(w, h)

  // each pixel's turn to go: smooth blotches mixed with fine noise
  const S = 22
  const gw = Math.ceil(w / S) + 2
  const coarse = Float32Array.from({ length: gw * (Math.ceil(h / S) + 2) }, Math.random)
  const smooth = (v) => v * v * (3 - 2 * v)
  const n = new Float32Array(w * h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = (x / S) | 0
      const Y = (y / S) | 0
      const u = smooth(x / S - X)
      const v = smooth(y / S - Y)
      const i = Y * gw + X
      const a = coarse[i] + (coarse[i + 1] - coarse[i]) * u
      const b = coarse[i + gw] + (coarse[i + gw + 1] - coarse[i + gw]) * u
      n[y * w + x] = (a + (b - a) * v) * 0.6 + Math.random() * 0.4
    }

  c.className = 'dz'
  im.data.fill(255)
  const draw = (t) => {
    const e = t * 1.24 - 0.12
    for (let i = 0; i < n.length; i++) im.data[i * 4 + 3] = clamp((e - n[i]) / 0.12 + 0.5) * 255
    g.putImageData(im, 0, 0)
  }
  draw(dir > 0 ? 0 : 1)
  li.append(c)
  li.style.opacity = ''
  return new Promise((done) => {
    const t0 = performance.now()
    const f = (now) => {
      const t = clamp((now - t0) / ms)
      draw(dir > 0 ? t : 1 - t)
      if (t < 1) return requestAnimationFrame(f)
      if (dir > 0) li.style.opacity = 0
      c.remove()
      done()
    }
    requestAnimationFrame(f)
  })
}
