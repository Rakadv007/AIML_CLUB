import { useRef } from 'react'
import { CO, GR, HOL, ST } from '../data/calendar'
import {
  CAL,
  DAYS,
  MO,
  MONTHS,
  NAME,
  WD,
  add,
  dayClass,
  dayColours,
  free,
  freeRuns,
  label,
  monthName,
  nice,
  pd,
  runLength,
  short,
} from '../lib/calendar'
import { RM } from '../lib/motion'
import Brand from './Brand'
import HashLink from './HashLink'
import Icon from './Icon'

const ORDER = [0, 1, 3, 2] // order the groups are listed in
const daysOf = (m) => DAYS.filter((d) => d.startsWith(m))
// the first of the month starts under its weekday
const dayStyle = (d, who, first) => ({
  ...dayColours(d, who),
  gridColumn: first ? pd(d).getDay() + 1 : undefined,
})

function Month({ cal, onMove, onPick }) {
  const { who, pick, month } = cal
  const m = MONTHS[month]
  const days = daysOf(m)
  const holidays = Object.keys(HOL).filter((h) => h.startsWith(m))
  return (
    <>
      <div className="mh">
        <h2>{monthName(m)}</h2>
        <button className="rnd" aria-label="Previous month" disabled={month === 0} onClick={(e) => onMove(-1, e)}>
          <Icon name="arrow" flip />
        </button>
        <button
          className="rnd"
          aria-label="Next month"
          disabled={month === MONTHS.length - 1}
          onClick={(e) => onMove(1, e)}
        >
          <Icon name="arrow" />
        </button>
      </div>
      <div className="dw" aria-hidden="true">
        {WD.map((w) => (
          <span key={w}>{w.slice(0, 3)}</span>
        ))}
      </div>
      <div className="gd">
        {days.map((d, i) => (
          <button
            key={d}
            className={dayClass(d, who)}
            data-d={d}
            aria-pressed={d === pick}
            tabIndex={d === pick || (!pick.startsWith(m) && !i) ? 0 : -1}
            aria-label={label(d, who)}
            style={dayStyle(d, who, !i)}
            onClick={() => onPick(d)}
          >
            {GR.map(([name], j) => (
              <u key={name} style={{ '--t': who.has(j) && CAL[d][j] !== 'F' ? '#f8f1e2' : 'rgba(11, 30, 48,.62)' }}>
                {name}
              </u>
            ))}
            <b>{+d.slice(8)}</b>
          </button>
        ))}
      </div>
      <p className="hol">
        <span>
          <b>{days.filter((d) => free(d, who)).length}</b>
          {` of ${days.length} days work for ${who.size === 4 ? 'all four groups' : 'your selection'}`}
        </span>
        {holidays.map((h) => {
          const [name, count] = HOL[h].split('|')
          const day = +h.slice(8)
          return (
            <span key={h}>
              <b>{count ? `${day}-${day + +count - 1}` : day}</b>
              {` ${name}`}
            </span>
          )
        })}
      </p>
      {m >= '2027-08' && (
        <p className="warn">
          From August 2027 the calendar shows public holidays only. Exams for these months are not in yet, so a free day
          here may change.
        </p>
      )}
    </>
  )
}

function Year({ who, onMonth }) {
  return (
    <div className="yr">
      {MONTHS.map((m, i) => {
        const days = daysOf(m)
        return (
          <section key={m}>
            <button onClick={() => onMonth(i)}>
              {`${MO[+m.slice(5) - 1].slice(0, 3)} ${m.slice(0, 4)}`}
              <span>{`${days.filter((d) => free(d, who)).length} free`}</span>
            </button>
            <div className="mg" role="img" aria-label={monthName(m)}>
              {days.map((d, j) => (
                <i key={d} className={dayClass(d, who)} style={dayStyle(d, who, !j)} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function DayPanel({ who, pick }) {
  const away = [...who].filter((i) => CAL[pick][i] !== 'F').length
  let status = `${away} of ${who.size} selected ${who.size === 1 ? 'group' : 'groups'} unavailable`
  if (!who.size) status = 'Select a group to check this day'
  else if (!away) status = who.size === 4 ? 'All four groups are free' : 'Everyone you selected is free'
  return (
    <div className="pn d" aria-live="polite">
      <h2>{`${WD[pd(pick).getDay()]}, ${nice(pick, 1)}`}</h2>
      <p className="s">{`${[NAME[pick], status].filter(Boolean).join('. ')}.`}</p>
      <dl>
        {ORDER.map((i) => (
          <div key={i}>
            <dt>{GR[i][1]}</dt>
            <dd style={{ '--k': CO[CAL[pick][i]] }}>{ST[CAL[pick][i]]}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function FreeStretches({ who, onGo }) {
  let when = 'Select at least one group above'
  if (who.size === 4) when = 'When all four groups are free'
  else if (who.size)
    when = `When ${[...who]
      .sort()
      .map((i) => GR[i][0])
      .join(' and ')} ${who.size > 1 ? 'are' : 'is'} free`
  return (
    <div className="pn">
      <h3>Next free stretches</h3>
      <p className="s">{when}</p>
      <div className="win">
        {freeRuns(who)
          .slice(0, 6)
          .map(([a, b]) => (
            <button key={a} onClick={() => onGo(a)}>
              <b>{a === b ? short(a) : `${short(a)} to ${short(b)}`}</b>
              <span>{`${runLength(a, b)} ${a === b ? 'day' : 'days'}`}</span>
            </button>
          ))}
      </div>
    </div>
  )
}

function Key({ all }) {
  return (
    <div className="key">
      <span
        className="qk"
        role="img"
        aria-label="Position key: top left 1st year, top right 2nd year Regular, bottom left 3rd and 4th year, bottom right 2nd year PBL"
      >
        <b>1st</b>
        <b>2R</b>
        <b>3/4</b>
        <b>2P</b>
      </span>
      {['H', 'L', 'S', 'F'].map((k) => (
        <span key={k}>
          <i style={{ '--k': CO[k] }} />
          {ST[k]}
        </span>
      ))}
      <span>
        <i className="g" style={{ '--k': '#f8f1e2' }} />
        <span>{all ? 'All four groups free' : 'Everyone selected is free'}</span>
      </span>
    </div>
  )
}

export default function CalendarView({ cal, hidden, headingRef }) {
  const { who, view, month, set, pickDay, toggle } = cal
  const main = useRef(null)

  const pickAndFocus = (d) => {
    if (!CAL[d]) return
    pickDay(d)
    main.current.querySelector(`[data-d="${d}"]`)?.focus()
  }
  const move = (step, e) => {
    const button = e.currentTarget
    set({ month: month + step })
    // at the first or last month the button switches off, so focus moves to the other one
    ;(button.disabled ? main.current.querySelector('.rnd:not(:disabled)') : button).focus()
  }
  const go = (day) => {
    pickDay(day)
    if (innerWidth < 1024) main.current.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })
  }
  const openMonth = (i) => {
    set({ month: i, view: 'm' })
    main.current.scrollIntoView({ block: 'nearest' })
  }
  const onKeyDown = (e) => {
    const d = e.target.dataset.d
    const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (!d || !n) return
    e.preventDefault()
    pickAndFocus(add(d, n))
  }

  return (
    <div id="cal" hidden={hidden}>
      <header className="top">
        <div className="shell">
          <HashLink className="brand" to="home">
            <Brand />
          </HashLink>
          <div className="right">
            <HashLink className="chip menu" to="home">
              <Icon name="arrow" flip />
              Back to the site
            </HashLink>
          </div>
        </div>
      </header>
      <main className="shell">
        <div className="ch">
          <h1 tabIndex={-1} ref={headingRef}>
            Club calendar
          </h1>
          <p>
            Each day is split into four, one part per group. Colour means that group is unavailable. A green outline
            marks a day when everyone you selected is free.
          </p>
        </div>
        <div className="ctl">
          <fieldset>
            <legend>Who needs to be there?</legend>
            <div className="gs">
              {ORDER.map((i) => (
                <button key={i} aria-pressed={who.has(i)} onClick={() => toggle(i)}>
                  {GR[i][1]}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="vw" role="group" aria-label="View">
            <button aria-pressed={view === 'm'} onClick={() => set({ view: 'm' })}>
              Month
            </button>
            <button aria-pressed={view === 'y'} onClick={() => set({ view: 'y' })}>
              All months
            </button>
          </div>
        </div>
        <Key all={who.size === 4} />
        <div className="cb">
          <div ref={main} onKeyDown={onKeyDown}>
            {view === 'm' ? (
              <Month cal={cal} onMove={move} onPick={pickAndFocus} />
            ) : (
              <Year who={who} onMonth={openMonth} />
            )}
          </div>
          <aside className="side">
            <DayPanel who={who} pick={cal.pick} />
            <FreeStretches who={who} onGo={go} />
          </aside>
        </div>
        <p className="cn">
          1st is 1st year, 2R is 2nd year Regular, 2P is 2nd year PBL, 3/4 is 3rd and 4th year. The 2027 holiday list is
          a tentative projection. August to December 2027 shows public holidays only.
        </p>
      </main>
    </div>
  )
}
