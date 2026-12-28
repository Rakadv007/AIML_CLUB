import { forwardRef, useImperativeHandle, useRef } from 'react'
import { RM } from '../lib/motion'
import { lock, unlock } from '../lib/scroll'

// A modal that fades out before it closes. The ref has open() and shut(),
// which returns true when there was something to close.
// Clicks on the backdrop, on anything marked data-close, and Escape all shut it.
const Dialog = forwardRef(function Dialog(props, ref) {
  const el = useRef(null)

  const open = () => {
    const d = el.current
    if (d.open) return
    d.classList.remove('c')
    d.showModal()
    d.scrollTop = 0
    lock()
  }
  const shut = () => {
    const d = el.current
    if (!d.open || d.classList.contains('c')) return false
    d.classList.add('c')
    setTimeout(
      () => {
        d.close()
        d.classList.remove('c')
        unlock()
      },
      RM ? 0 : 260,
    )
    return true
  }
  useImperativeHandle(ref, () => ({ open, shut }))

  return (
    <dialog
      {...props}
      ref={el}
      onCancel={(e) => {
        e.preventDefault()
        shut()
      }}
      onClick={(e) => {
        if (e.target === el.current || e.target.closest('[data-close]')) shut()
      }}
    />
  )
})
export default Dialog
