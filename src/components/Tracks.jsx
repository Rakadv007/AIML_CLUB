import { TRACKS } from '../data/tracks'
import { useClub } from '../hooks/useClub'
import Icon from './Icon'
import Reveal, { Lines } from './Reveal'

export default function Tracks() {
  const { openTrack } = useClub()
  return (
    <section id="tracks">
      <div className="shell sec">
        <div className="head">
          <Lines className="h2" text="Tracks" />
          <Reveal as="p" className="lead">
            Pick one track at 500 points
          </Reveal>
          <Reveal as="p" className="intro">
            From here the syllabus and deliverables diverge across the Foundation and Practitioner tiers. Open a track
            to read its syllabus.
          </Reveal>
        </div>
        <ul className="rows">
          {TRACKS.map((t, i) => (
            <Reveal as="li" key={t.n} d={i * 80}>
              <button className="row" onClick={() => openTrack(i)}>
                <h3>{t.n}</h3>
                <p>{t.d}</p>
                <b>
                  <Icon name="up" />
                </b>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
