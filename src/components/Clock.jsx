import { useEffect, useState } from 'react'
import { MO } from '../lib/calendar'

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

export function Time() {
  const d = useNow()
  return (
    <b className="time">
      {`${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}${d.getHours() < 12 ? 'am' : 'pm'}`}
    </b>
  )
}

export function Today() {
  const d = useNow()
  return <span className="date">{`${d.getDate()} ${MO[d.getMonth()]}, ${d.getFullYear()}`}</span>
}
