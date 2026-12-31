// Date helpers and the rules of the club calendar. The dates themselves are in data/calendar.js.
import { RUNS, END, HOL, GR, ST, CO } from '../data/calendar'

export const MO = 'January February March April May June July August September October November December'.split(' ')
export const WD = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')

const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const pd = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const add = (s, n) => {
  const d = pd(s)
  d.setDate(d.getDate() + n)
  return iso(d)
}

export const DAYS = [] // every day in the calendar, as yyyy-mm-dd
export const CAL = {} // day -> four letters, one per group
export const NAME = {} // day -> holiday name

const starts = RUNS.trim()
  .split(/\s+/)
  .map((x) => x.split(':'))
starts.forEach(([start, code], i) => {
  const next = starts[i + 1]?.[0]
  for (let d = start; next ? d < next : d <= END; d = add(d, 1)) {
    CAL[d] = code
    DAYS.push(d)
  }
})
for (const k in HOL) {
  const [name, days] = HOL[k].split('|')
  for (let i = 0; i < (+days || 1); i++) NAME[add(k, i)] = name
}

export const MONTHS = [...new Set(DAYS.map((d) => d.slice(0, 7)))]
export const ALL = new Set([0, 1, 2, 3])

export const today = () => iso(new Date())
// today, or the first day of the calendar when today is outside it
export const firstDay = () => (today() >= DAYS[0] && today() <= END ? today() : DAYS[0])
export const monthIndex = (day) => MONTHS.indexOf(day.slice(0, 7))

export const free = (s, who) => !!CAL[s] && who.size > 0 && [...who].every((i) => CAL[s][i] === 'F')

export const nice = (s, y) => {
  const d = pd(s)
  return `${d.getDate()} ${MO[d.getMonth()]}${y ? ' ' + d.getFullYear() : ''}`
}
export const short = (s) => {
  const d = pd(s)
  return `${d.getDate()} ${MO[d.getMonth()].slice(0, 3)}`
}
export const monthName = (m) => `${MO[+m.slice(5) - 1]} ${m.slice(0, 4)}`
export const label = (s, who) =>
  `${WD[pd(s).getDay()]} ${nice(s, 1)}. ${GR.map((g, i) => (who.has(i) ? `${g[1]}: ${ST[CAL[s][i]]}` : ''))
    .filter(Boolean)
    .join('. ')}${NAME[s] ? '. ' + NAME[s] : ''}`

// Class and colours of one four-part day square
export const dayClass = (s, who) => `q${free(s, who) ? ' ok' : ''}${s === today() ? ' td' : ''}`
export const dayColours = (s, who) =>
  Object.fromEntries(['--a', '--b', '--cc', '--dd'].map((v, i) => [v, who.has(i) ? CO[CAL[s][i]] : '#ddd3bf']))

// Runs of consecutive free days, from today on
export function freeRuns(who) {
  const out = []
  let c = null
  for (const d of DAYS) {
    if (d < firstDay()) continue
    if (!free(d, who)) c = null
    else if (c) c[1] = d
    else out.push((c = [d, d]))
  }
  return out
}
export const runLength = (a, b) => Math.round((pd(b) - pd(a)) / 864e5) + 1
