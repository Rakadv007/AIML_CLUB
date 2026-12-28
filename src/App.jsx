import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Advancement from './components/Advancement'
import CalendarTeaser from './components/CalendarTeaser'
import CalendarView from './components/CalendarView'
import Explorer from './components/Explorer'
import Footer from './components/Footer'
import HashLink from './components/HashLink'
import Header from './components/Header'
import Hero from './components/Hero'
import Loader from './components/Loader'
import MenuDialog from './components/MenuDialog'
import Numbers from './components/Numbers'
import Policies from './components/Policies'
import TrackDialog from './components/TrackDialog'
import Tracks from './components/Tracks'
import Vision from './components/Vision'
import Workforces from './components/Workforces'
import { useCalendar } from './hooks/useCalendar'
import { Club } from './hooks/useClub'
import { Ready } from './hooks/useReveal'
import { RM } from './lib/motion'
import { resizeScroll, startSmoothScroll, toY } from './lib/scroll'

const onCalendar = () => location.hash === '#calendar'

export default function App() {
  const [ready, setReady] = useState(false) // the loader has gone
  const [showCal, setShowCal] = useState(onCalendar)
  const [track, setTrack] = useState(null)
  const cal = useCalendar()

  const site = useRef(null)
  const calHeading = useRef(null)
  const menu = useRef(null)
  const trackDialog = useRef(null)
  const advancement = useRef(null)
  const place = useRef({ cal: showCal, saved: 0 }).current // where we are, and where the site was scrolled to

  // #calendar is its own place, every other hash is a section of the site
  function route(first) {
    const id = location.hash.slice(1)
    const was = place.cal
    place.cal = id === 'calendar'
    if (place.cal && !was) place.saved = scrollY
    flushSync(() => setShowCal(place.cal))
    document.title = place.cal ? 'Club calendar | The AIML Club' : 'The AIML Club'
    resizeScroll()
    if (place.cal) {
      toY(0, true)
      if (!first) calHeading.current.focus({ preventScroll: true })
      return
    }
    const target = id && document.getElementById(id)
    if (target && site.current.contains(target) && (was || id !== 'home'))
      toY(target.getBoundingClientRect().top + scrollY, was || first)
    else if (was) toY(place.saved, true)
  }

  function start() {
    flushSync(() => setReady(true))
    route(true)
    addEventListener('hashchange', () => route())
  }

  useEffect(startSmoothScroll, [])

  // Follow a link to a section or to the calendar
  function go(id, day) {
    const move = () => {
      if (day) cal.pickDay(day)
      if (id === 'calendar' || place.cal) {
        if (location.hash === `#${id}`) route()
        else location.hash = id
        return
      }
      const target = document.getElementById(id)
      toY(id === 'home' ? 0 : target.getBoundingClientRect().top + scrollY)
      if (id === 'main') {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
    // links in the menu let it close first
    if (menu.current.shut()) setTimeout(move, RM ? 0 : 280)
    else move()
  }

  const club = {
    go,
    openMenu: () => menu.current.open(),
    openTier: (i) => advancement.current.open(i),
    openTrack: (i) => {
      flushSync(() => setTrack(i))
      trackDialog.current.open()
    },
  }

  return (
    <Club.Provider value={club}>
      <Ready.Provider value={ready}>
        <HashLink className="skip" to="main">
          Skip to content
        </HashLink>
        {!ready && <Loader onDone={start} />}
        <div id="site" ref={site} hidden={showCal}>
          <Header />
          <main id="main">
            <Hero />
            <Vision />
            <Numbers />
            <Advancement ref={advancement} />
            <Explorer />
            <Tracks />
            <Workforces />
            <Policies />
            <CalendarTeaser />
          </main>
          <Footer />
        </div>
        <CalendarView cal={cal} hidden={!showCal} headingRef={calHeading} />
        <MenuDialog ref={menu} />
        <TrackDialog ref={trackDialog} index={track} />
      </Ready.Provider>
    </Club.Provider>
  )
}
