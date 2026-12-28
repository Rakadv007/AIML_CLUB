import { useClub } from '../hooks/useClub'
import Brand from './Brand'
import { Time, Today } from './Clock'
import HashLink from './HashLink'
import Icon from './Icon'
import Reveal from './Reveal'

const LINKS = ['Vision', 'Advancement', 'Tracks', 'Workforces', 'Policies', 'Calendar']

export default function Header() {
  const { openMenu } = useClub()
  return (
    <Reveal as="header" className="top" hero y={-14} d={150}>
      <div className="shell">
        <HashLink className="brand" to="home">
          <Brand />
        </HashLink>
        <nav aria-label="Main">
          {LINKS.map((n) => (
            <HashLink key={n} to={n.toLowerCase()}>
              {n}
            </HashLink>
          ))}
        </nav>
        <div className="right">
          <div className="chip clock">
            <Time />
            <Today />
          </div>
          <button className="chip menu" aria-haspopup="dialog" onClick={openMenu}>
            <Icon name="menu" />
            Menu
          </button>
        </div>
      </div>
    </Reveal>
  )
}
