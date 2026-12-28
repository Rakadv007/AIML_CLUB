import { createContext, useContext } from 'react'

// Page-wide actions, provided by App: go, openTier, openTrack, openMenu
export const Club = createContext(null)
export const useClub = () => useContext(Club)
