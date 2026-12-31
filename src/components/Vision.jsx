import HashLink from './HashLink'
import Icon from './Icon'
import Reveal, { Lines, Words } from './Reveal'

// The small network drawing: x position and node heights of each layer
const LAYERS = [
  [24, [50, 110, 170]],
  [96, [24, 82, 138, 196]],
  [168, [24, 82, 138, 196]],
  [240, [80, 140]],
]
const LIT = ['24,110', '96,82', '168,138', '240,80'] // nodes on the highlighted path

function Network() {
  return (
    <svg viewBox="10 10 244 200" fill="none" aria-hidden="true">
      {LAYERS.slice(0, -1).flatMap(([x, ys], i) =>
        ys.flatMap((a) =>
          LAYERS[i + 1][1].map((b) => (
            <path key={`${x},${a},${b}`} d={`M${x} ${a}L${LAYERS[i + 1][0]} ${b}`} stroke="#0b1e30" strokeOpacity=".1" />
          )),
        ),
      )}
      <path d="M24 110L96 82L168 138L240 80" stroke="#c11720" strokeWidth="1.6" />
      {LAYERS.flatMap(([x, ys]) =>
        ys.map((y) => {
          const on = LIT.includes(`${x},${y}`)
          return (
            <circle
              key={`${x},${y}`}
              cx={x}
              cy={y}
              r="8"
              fill={on ? '#c11720' : '#f8f1e2'}
              stroke={on ? '#c11720' : '#cfc4ad'}
            />
          )
        }),
      )}
    </svg>
  )
}

export default function Vision() {
  return (
    <section id="vision">
      <div className="shell vis">
        <div className="g">
          <Network />
          <Reveal as="p" y={12}>
            Away from the confines of traditional academic routines, close to practical engineering.
          </Reveal>
        </div>
        <div className="vr">
          <Lines className="h2" text="Vision" />
          <Words className="say">
            We champion curious, self-driven students who are{' '}
            <em>eager to explore deeper, experiment boldly, and master practical engineering.</em>
          </Words>
          <Reveal className="vf" y={12} d={200}>
            <p>Standing comes from curiosity, contribution and completed work, not from mandatory attendance.</p>
            <HashLink className="pill o" to="policies">
              How the club runs
              <b>
                <Icon name="arrow" />
              </b>
            </HashLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
