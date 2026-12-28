import { TIERS } from '../data/tiers'
import { TRACKS } from '../data/tracks'
import { useClub } from '../hooks/useClub'
import Brand from './Brand'
import HashLink from './HashLink'

export default function Footer() {
  const { openTier, openTrack } = useClub()
  return (
    <footer className="dk">
      <div className="shell">
        <div className="fg">
          <div>
            <span className="brand">
              <Brand />
            </span>
            <p>Building systems, not just demos, and making AI dependable in the real world.</p>
          </div>
          <div>
            <h3>Club</h3>
            <ul>
              {['Vision', 'Workforces', 'Policies', 'Calendar'].map((n) => (
                <li key={n}>
                  <HashLink to={n.toLowerCase()}>{n}</HashLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Tiers</h3>
            <ul>
              {TIERS.map((t, i) => (
                <li key={t.n}>
                  <button onClick={() => openTier(i)}>{t.n}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Tracks</h3>
            <ul>
              {TRACKS.map((t, i) => (
                <li key={t.n}>
                  <button onClick={() => openTrack(i)}>{t.short}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg">
          <span>© 2026 The AIML Club</span>
          <HashLink to="home">Back to top ↑</HashLink>
        </div>
      </div>
      <div className="wm" aria-hidden="true">
        AIML
      </div>
    </footer>
  )
}
