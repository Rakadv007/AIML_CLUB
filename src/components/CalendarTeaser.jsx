import { ALL, DAYS, WD, dayClass, dayColours, firstDay, free, label, nice, pd, today } from '../lib/calendar'
import HashLink from './HashLink'
import Icon from './Icon'
import Reveal from './Reveal'

function headline() {
  const day = DAYS.find((d) => d >= firstDay() && free(d, ALL))
  if (!day) return 'Find a day that works for everyone'
  return day === today() ? 'All four groups are free today' : `All four groups are next free on ${nice(day)}`
}

export default function CalendarTeaser() {
  const twoWeeks = DAYS.filter((d) => d >= firstDay()).slice(0, 14)
  return (
    <section aria-label="Club calendar">
      <div className="shell" style={{ paddingBottom: '4rem' }}>
        <Reveal className="tz">
          <div>
            <h2 className="h2">Club calendar</h2>
            <p className="lead">{headline()}</p>
            <p>
              See who is away for holidays, semester exams, lab exams and mid-terms, and find days when every year can
              meet.
            </p>
            <HashLink className="pill l" to="calendar">
              Explore the calendar
              <b>
                <Icon name="arrow" />
              </b>
            </HashLink>
          </div>
          <div className="wk">
            {twoWeeks.map((d) => (
              <HashLink key={d} to="calendar" day={d} aria-label={label(d, ALL)}>
                <span>{WD[pd(d).getDay()].slice(0, 3)}</span>
                <span className={dayClass(d, ALL)} style={dayColours(d, ALL)}>
                  <b>{+d.slice(8)}</b>
                </span>
              </HashLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
