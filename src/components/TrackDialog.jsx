import { forwardRef } from 'react'
import { TBD, TRACKS } from '../data/tracks'
import Dialog from './Dialog'
import Icon from './Icon'

function Syllabus({ title, points, items, children }) {
  return (
    <div className="blk">
      <h3>
        {title}
        <span>{points}</span>
      </h3>
      <ul className="syl">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="tbd">{children}</p>
    </div>
  )
}

// index: the track to show, or null before one was opened
export default forwardRef(function TrackDialog({ index }, ref) {
  const t = TRACKS[index]
  return (
    <Dialog id="modal" aria-labelledby="mt" data-lenis-prevent="" ref={ref}>
      {t && (
        <>
          <button className="x" data-close="" aria-label="Close">
            <Icon name="close" />
          </button>
          <span className="eb">{`Track ${index + 1} of 3`}</span>
          <h2 id="mt">{t.n}</h2>
          <p className="sub">{`Leads towards: ${t.ro.join(', ')}.`}</p>
          <Syllabus title="Foundation syllabus" points="500 to 1,250 pts" items={t.f}>
            Assessed through 8 milestone tasks and 2 hackathons.
          </Syllabus>
          <Syllabus title="Practitioner syllabus" points="1,250 to 2,000 pts" items={t.p}>
            {`Assessed through 2 conferences or summits, 1 ${t.pj} and practical execution credit.`}
          </Syllabus>
          <p className="tbd">{TBD}</p>
        </>
      )}
    </Dialog>
  )
})
