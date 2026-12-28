import { TASKS, TIERS } from '../data/tiers'
import Icon from './Icon'

// What a tier card shows. The badge is left off the copy that grows into the panel.
export function CardFace({ tier: t, badge = true }) {
  return (
    <>
      <span className="m">
        <span>{t.r}</span>
        {badge && (
          <span className="bdg">
            <Icon name="up" />
          </span>
        )}
      </span>
      <img src={t.img} alt="" />
      <h3>{t.n}</h3>
      <p>{t.d}</p>
      <ul className="tags">
        {t.t.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <span className="prog">
        <i style={{ width: `${t.to / 20}%` }} />
      </span>
    </>
  )
}

// The metal side of an opened tier: what it is on the left, its tasks on the right
export function TierDetails({ index, onBack }) {
  const t = TIERS[index]
  return (
    <>
      <div className="tl">
        <img src={t.img} alt="" />
        <h3 tabIndex={-1}>{t.n}</h3>
        <span className="r">{t.r}</span>
        <p>{t.d}</p>
        <h4>What it opens up</h4>
        <ul>
          {t.v.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <button className="bkb" onClick={onBack}>
          <Icon name="arrow" flip />
          All four tiers
        </button>
      </div>
      <div className="tr" data-lenis-prevent="" tabIndex={0} role="group" aria-label={`${t.n} tasks`}>
        {TASKS[index].map(([heading, tasks]) => (
          <TaskGroup key={heading} heading={heading} tasks={tasks} />
        ))}
      </div>
    </>
  )
}

function TaskGroup({ heading, tasks }) {
  return (
    <>
      <h4>{heading}</h4>
      <ul>
        {tasks.map(([name, detail, points]) => (
          <li key={name}>
            <strong>{name}</strong>
            {points && <b>{points}</b>}
            {detail && <small>{detail}</small>}
          </li>
        ))}
      </ul>
    </>
  )
}
