import { RM, clamp } from './motion'

/* Hero: two hands, almost touching.
   The hands glide in and part as you scroll. The pointer paints a soft trail
   that turns the painted hands into a dot-matrix version of themselves.
   stage: the wrapper, cv: the canvas, im: [left img, right img], spk: the spark, hero: the section */
export function startHands({ stage, cv, im, spk, hero }) {
  if (RM) return
  const ctx = cv.getContext('2d')
  const mk = (w, h) => {
    const c = document.createElement('canvas')
    c.width = Math.max(1, w | 0)
    c.height = Math.max(1, h | 0)
    return c
  }
  let W = 0,
    H = 0,
    k = 1,
    pic = im,
    dots = [],
    mask,
    mx,
    tmp,
    tx,
    brush,
    R = 0,
    pts = [],
    last = null,
    idle = 999,
    cur = null,
    dirty = true,
    vis = true
  const MS = 0.5
  function dotify(img, w, h) {
    // halftone of the painting plus a few linked nodes
    const s = Math.max(4 * k, W * 0.0052),
      nx = Math.ceil(w / s),
      ny = Math.ceil(h / s),
      a = mk(nx, ny),
      ac = a.getContext('2d', { willReadFrequently: true })
    ac.imageSmoothingQuality = 'high'
    ac.drawImage(img, 0, 0, nx, ny)
    const d = ac.getImageData(0, 0, nx, ny).data,
      c = mk(w, h),
      g = c.getContext('2d'),
      nodes = []
    g.fillStyle = '#0b1e30'
    for (let y = 0; y < ny; y++)
      for (let x = 0; x < nx; x++) {
        const i = (y * nx + x) * 4
        if (d[i + 3] < 130) continue
        const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255,
          r = s * Math.max(0.13, Math.min(0.56, (1 - l) * 0.95)),
          px = (x + 0.5) * s,
          py = (y + 0.5) * s
        g.beginPath()
        g.arc(px, py, r, 0, 7)
        g.fill()
        if ((x * 7 + y * 13) % 29 === 0) nodes.push([px, py])
      }
    g.strokeStyle = g.fillStyle = '#c11720'
    g.lineWidth = 1.3 * k
    nodes.forEach((n, i) => {
      nodes
        .map((m, j) => [j, Math.hypot(m[0] - n[0], m[1] - n[1])])
        .filter((q) => q[0] > i && q[1] < s * 8)
        .sort((p, q) => p[1] - q[1])
        .slice(0, 3)
        .forEach(([j]) => {
          g.beginPath()
          g.moveTo(...n)
          g.lineTo(...nodes[j])
          g.stroke()
        })
      g.beginPath()
      g.arc(n[0], n[1], s * 0.42, 0, 7)
      g.fill()
    })
    return c
  }
  function size() {
    const r = stage.getBoundingClientRect()
    if (!r.width || !im[0].naturalWidth) return
    k = Math.min(devicePixelRatio || 1, 2)
    const w = Math.round(r.width * k),
      h = Math.round(r.height * k)
    if (w === W && h === H) return
    W = cv.width = w
    H = cv.height = h
    dots = im.map((m, i) => {
      const dw = W * (i ? 0.458 : 0.542)
      return dotify(m, dw, (dw * m.naturalHeight) / m.naturalWidth)
    })
    pic = im.map((m, i) => {
      const w = Math.round(W * (i ? 0.458 : 0.542) * 2)
      if (m.naturalWidth <= w) return m
      const c = mk(w, (w * m.naturalHeight) / m.naturalWidth),
        g = c.getContext('2d')
      g.imageSmoothingQuality = 'high'
      g.drawImage(m, 0, 0, c.width, c.height)
      return c
    }) // large photos are reduced once, not every frame
    mask = mk(W * MS, H * MS)
    mx = mask.getContext('2d')
    tmp = mk(W, H)
    tx = tmp.getContext('2d')
    R = Math.min(143 * k, W * 0.1) * MS
    const D = Math.ceil(R * 2)
    brush = mk(D, D)
    const b = brush.getContext('2d'),
      g = b.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2)
    g.addColorStop(0, '#f8f1e2')
    g.addColorStop(0.55, 'rgba(248, 241, 226,.82)')
    g.addColorStop(1, 'rgba(248, 241, 226,0)')
    b.fillStyle = g
    b.fillRect(0, 0, D, D)
    if (cur === null) cur = W * 0.75
    dirty = true
  }
  function put(c, src, p) {
    ;[0, 1].forEach((i) => {
      const w = W * (i ? 0.458 : 0.542),
        h = (w * im[i].naturalHeight) / im[i].naturalWidth,
        x = i ? W - w + cur : -cur,
        y = H * 0.1
      c.save()
      c.translate(x + w / 2, y + h / 2)
      c.rotate(((i ? 1 : -1) * p * 4 * Math.PI) / 180)
      c.drawImage(src[i], -w / 2, -h / 2, w, h)
      c.restore()
    })
  }
  function push(x, y) {
    if (!mask) return
    if (x < -R || y < -R || x > mask.width + R || y > mask.height + R) {
      last = null
      return
    }
    if (last) {
      const d = Math.hypot(x - last[0], y - last[1]),
        n = Math.min(Math.ceil(d / Math.max(R * 0.3, 1)), 60)
      for (let i = 1; i <= n; i++) pts.push([last[0] + ((x - last[0]) * i) / n, last[1] + ((y - last[1]) * i) / n])
    } else pts.push([x, y])
    last = [x, y]
  }
  function hint() {
    const t0 = performance.now(),
      D = 1700
    last = null
    const f = (t) => {
      const p = clamp((t - t0) / D),
        e = p * p * (3 - 2 * p)
      push(mask.width * (0.3 + 0.45 * e), mask.height * (0.45 - 0.1 * Math.sin(e * 3.14)))
      if (p < 1) requestAnimationFrame(f)
      else last = null
    }
    requestAnimationFrame(f)
  }
  function tick() {
    requestAnimationFrame(tick)
    if (!vis || !W) return
    const p = clamp(scrollY / (hero.offsetHeight * 0.7)),
      tgt = p * W * 0.75
    if (Math.abs(tgt - cur) > 0.3) {
      cur += (tgt - cur) * 0.055
      dirty = true
    }
    const drawing = pts.length > 0
    if (drawing) idle = 0
    else idle++
    if (idle <= 120) {
      mx.globalCompositeOperation = 'destination-out'
      mx.fillStyle = `rgba(0,0,0,${drawing ? 0.016 : Math.min(0.016 + idle * 0.004, 0.5)})`
      mx.fillRect(0, 0, mask.width, mask.height)
      mx.globalCompositeOperation = 'source-over'
      pts.forEach((q) => mx.drawImage(brush, q[0] - R, q[1] - R))
      pts = []
      if (idle === 120) mx.clearRect(0, 0, mask.width, mask.height)
      dirty = true
    }
    if (!dirty) return
    dirty = false
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, W, H)
    put(ctx, pic, p)
    if (idle < 120) {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.drawImage(mask, 0, 0, W, H)
      tx.globalCompositeOperation = 'source-over'
      tx.clearRect(0, 0, W, H)
      put(tx, dots, p)
      tx.globalCompositeOperation = 'destination-in'
      tx.drawImage(mask, 0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
      ctx.drawImage(tmp, 0, 0)
    }
    const s = clamp(1 - cur / (W * 0.05))
    spk.style.transform = `scale(${s}) rotate(${(1 - s) * 180}deg)`
  }
  async function start() {
    try {
      await Promise.all(im.map((i) => i.decode()))
    } catch {}
    size()
    stage.classList.add('cv')
    new ResizeObserver(size).observe(stage)
    new IntersectionObserver((e) => {
      vis = e[0].isIntersecting
      dirty = true
    }).observe(hero)
    addEventListener(
      'pointermove',
      (e) => {
        const r = stage.getBoundingClientRect()
        push((e.clientX - r.left) * k * MS, (e.clientY - r.top) * k * MS)
      },
      { passive: true },
    )
    requestAnimationFrame(tick)
    setTimeout(() => mask && hint(), 1900)
  }

  start()
}
