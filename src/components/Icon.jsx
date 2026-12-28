const SPARK = 'M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z'
const PATHS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  up: 'M7 17 17 7M8 7h9v9',
  close: 'M4 4l16 16M20 4 4 20',
  menu: 'M4 6h16M4 12h16M4 18h16',
}

export default function Icon({ name, flip }) {
  return (
    <svg className={`i${flip ? ' flip' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

export function Spark() {
  return (
    <svg className="i f" viewBox="0 0 48 48" aria-hidden="true">
      <path d={SPARK} />
    </svg>
  )
}
