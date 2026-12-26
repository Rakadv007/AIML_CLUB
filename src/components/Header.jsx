export default function Header() {
  return (
    <header>
      <a className="logo" href="#top">AIML</a>
      <nav>
        <a href="#top">Home</a><i></i>
        <a href="#vision">Vision</a><i></i>
        <a href="#tracks">Tracks</a><i></i>
        <a href="#ladder">Advancements</a>
      </nav>
      <div className="tools">
        EN ⌄{' '}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-label="Search">
          <circle cx="7" cy="7" r="5.2" /><path d="M11 11l4 4" />
        </svg>
      </div>
    </header>
  )
}
