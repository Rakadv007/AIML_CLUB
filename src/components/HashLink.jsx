import { useClub } from '../hooks/useClub'

// A link to a section (#tracks) or to the calendar (#calendar). day opens the calendar on that day.
export default function HashLink({ to, day, ...props }) {
  const { go } = useClub()
  return (
    <a
      {...props}
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault()
        go(to, day)
      }}
    />
  )
}
