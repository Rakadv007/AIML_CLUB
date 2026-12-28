import Reveal, { Lines } from './Reveal'

const STEPS = [
  [
    'Gather at least 5 members',
    'Any group with a common interest in an emerging AI path may petition to form an independent Workforce.',
  ],
  [
    'Prepare, then get tested',
    "You get a defined preparation window to study the path independently. The group is then tested on its foundational knowledge right under an expert's provision.",
  ],
  [
    'Meet in dedicated weekly slots',
    'Pass the readiness check and the Workforce gets its own weekly club slots to plan roadmaps, divide technical roles and teach one another, grow together for around 2 months to learn the field in depth.',
  ],
  [
    'Deliver a team project in about 3 months',
    'Once the team works together consistently, propose a self-selected project. A Club Expert approves it, and you deliver it within roughly three months.',
  ],
]

export default function Workforces() {
  return (
    <section id="workforces">
      <div className="shell sec wf" style={{ paddingBlock: 0 }}>
        <div>
          <Lines className="h2" text="Workforces" />
          <Reveal as="p" className="lead" style={{ marginTop: '.9rem' }}>
            Peer-led teams on emerging paths
          </Reveal>
          <Reveal as="p" className="intro">
            Alongside the three tracks, self-driven students can explore fast-moving AI domains through collaboration
            with team members, intra group skill management and other team based skills developed through a team
            project.
          </Reveal>
        </div>
        <ol className="steps">
          {STEPS.map(([title, text]) => (
            <Reveal as="li" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
