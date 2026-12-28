import { useState } from 'react'
import { flushSync } from 'react-dom'
import { ALL, CAL, firstDay, monthIndex } from '../lib/calendar'

// State of the calendar view. Updates are drawn at once, so callers can move focus right after them.
export function useCalendar() {
  const [state, setState] = useState(() => ({
    who: ALL, // selected groups
    pick: firstDay(), // selected day
    month: monthIndex(firstDay()), // index into MONTHS
    view: 'm', // m one month, y all months
  }))
  const set = (patch) => flushSync(() => setState((s) => ({ ...s, ...patch })))
  return {
    ...state,
    set,
    pickDay: (day) => CAL[day] && set({ pick: day, month: monthIndex(day), view: 'm' }),
    toggle: (group) => {
      const who = new Set(state.who)
      if (!who.delete(group)) who.add(group)
      set({ who })
    },
  }
}
