import Reveal, { Lines } from './Reveal'

const POLICIES = [
  [
    'Supervised work, responsible AI use',
    'All club-related tasks are performed in the presence of Club Experts or Guides. AI tools may speed up and ease work you can already do independently. They are never a substitute for concepts or tasks you do not understand.',
  ],
  [
    'Learning first, not attendance driven',
    'The club exists for active learning, exchanging ideas and building real systems. Unlike traditional classes, standing and progression are governed by curiosity, contribution and completed work.',
  ],
]

export default function Policies() {
  return (
    <section id="policies">
      <div className="shell sec">
        <div className="head">
          <Lines className="h2" text="Policies" />
          <Reveal as="p" className="lead">
            How the club runs
          </Reveal>
        </div>
        <ul className="pol">
          {POLICIES.map(([title, text], i) => (
            <Reveal as="li" key={title} d={i * 90}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
