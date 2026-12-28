import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { RM } from '../lib/motion'

const px = (v) => (v === undefined ? undefined : `${v}px`)

// A block that fades and slides in. y: start offset in px, s: start scale, d: delay in ms.
export default function Reveal({ as: Tag = 'div', className = '', y, s, d, hero, style, ...props }) {
  const ref = useRef(null)
  const shown = useReveal(ref, hero)
  return (
    <Tag
      ref={ref}
      className={`${className} rv${shown ? ' in' : ''}`.trim()}
      style={{ '--y': px(y), '--s': s, '--d': d === undefined ? undefined : `${d}ms`, ...style }}
      {...props}
    />
  )
}

// A heading whose lines rise one after another. text: one string per forced line.
export function Lines({ as: Tag = 'h2', className, text, stagger = 90, delay = 0, hero }) {
  const ref = useRef(null)
  const shown = useReveal(ref, hero)
  const [rows, setRows] = useState(null) // the lines as they wrapped on screen, while they animate
  const parts = [].concat(text)

  useLayoutEffect(() => {
    if (!shown || RM) return
    // measure where each word landed to find the real line breaks
    const el = ref.current
    const found = []
    let y = null
    const range = document.createRange()
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    while (walk.nextNode()) {
      for (const m of walk.currentNode.data.matchAll(/\S+/g)) {
        range.setStart(walk.currentNode, m.index)
        range.setEnd(walk.currentNode, m.index + m[0].length)
        const top = range.getBoundingClientRect().top
        if (y === null || Math.abs(top - y) > 4) {
          found.push([])
          y = top
        }
        found.at(-1).push(m[0])
      }
    }
    setRows(found.map((r) => r.join(' ')))
    const done = setTimeout(() => setRows(null), delay + found.length * stagger + 1000)
    return () => clearTimeout(done)
  }, [shown, stagger, delay])

  return (
    <Tag ref={ref} className={[className, shown && 'shown'].filter(Boolean).join(' ') || undefined} data-lines="">
      {rows
        ? rows.map((r, i) => (
            <span className="ln" key={i}>
              <i style={{ animationDelay: `${delay + i * stagger}ms` }}>{r}</i>
            </span>
          ))
        : parts.flatMap((p, i) => (i ? [<br key={i} />, p] : [p]))}
    </Tag>
  )
}

// Wraps every word in a span that rises a little after the one before it
function splitWords(children, count) {
  return Children.map(children, (c) => {
    if (typeof c === 'string')
      return c.split(/(\s+)/).map((t, i) =>
        t.trim() ? (
          <span className="wd" key={i} style={{ animationDelay: `${count.n++ * 35}ms` }}>
            {t}
          </span>
        ) : (
          t
        ),
      )
    return isValidElement(c) ? cloneElement(c, {}, splitWords(c.props.children, count)) : c
  })
}

export function Words({ className, children }) {
  const ref = useRef(null)
  const shown = useReveal(ref)
  return (
    <p ref={ref} className={`${className}${shown ? ' shown' : ''}`} data-words="">
      {shown && !RM ? splitWords(children, { n: 0 }) : children}
    </p>
  )
}
