import { forwardRef } from 'react'
import Brand from './Brand'
import { Time, Today } from './Clock'
import Dialog from './Dialog'
import HashLink from './HashLink'
import Icon from './Icon'

const LINKS = ['Home', 'Vision', 'Advancement', 'Tracks', 'Workforces', 'Policies', 'Calendar']

export default forwardRef(function MenuDialog(_, ref) {
  return (
    <Dialog id="nav" className="dk" aria-label="Menu" ref={ref}>
      <div className="shell nt">
        <span className="brand">
          <Brand />
        </span>
        <button data-close="">
          <Icon name="close" />
          Close
        </button>
      </div>
      <ul className="shell">
        {LINKS.map((n, i) => (
          <li key={n}>
            <HashLink to={n.toLowerCase()} style={{ '--n': i }}>
              {n}
            </HashLink>
          </li>
        ))}
      </ul>
      <div className="shell nb">
        <span>
          Local time <Time />
        </span>
        <Today />
      </div>
    </Dialog>
  )
})
