import Reveal, { Lines } from './Reveal'

const CARDS = [
  [
    'What AI and ML actually are',
    'Develop an understanding of what AI, ML, Data Science actually are. Develop familiarity.',
  ],
  [
    'Why it exists, and where it is used',
    'Practical applications across healthcare, finance, search, manufacturing, agriculture and everyday software. Understand why and how something came into existence. What are its uses, scope and viability in the real world?',
  ],
  [
    'Strengths and limits',
    'Understand how it excels at pattern discovery, scale and automation while it falls short on data bias, reliability and compute cost.',
  ],
]
const HISTORY = [
  'Early symbolic logic',
  'Perceptrons',
  'AI winters',
  'Statistical learning',
  'Deep learning breakthrough',
  'Modern foundation models',
]

export default function Explorer() {
  return (
    <section className="exp" id="explorer">
      <div className="shell sec">
        <div className="head">
          <Lines className="h2" text="The Explorer stage" />
          <Reveal as="p" className="lead">
            Context before tools
          </Reveal>
          <Reveal as="p" className="intro">
            All newcomers begin together, before choosing any track. This stage builds the bigger picture first, so the
            choice at 500 points is an informed one.
          </Reveal>
        </div>
        <ul className="eg">
          {CARDS.map(([title, text], i) => (
            <Reveal as="li" key={title} d={i * 90}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="his">
          <h3>The overlooked history</h3>
          <p>Past failures still shape today's engineering rules, so Explorers learn how the field got here.</p>
          <ol>
            {HISTORY.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
