const POLICIES = [
  ['Policy 1', 'Supervised Execution & Responsible AI Use', 'All club-related tasks must be completed in the presence of Experts or Guides. AI tools must only be used to reduce effort on tasks a member already understands and is capable of doing, never to execute tasks the member does not understand.'],
  ['Policy 2', 'Learning-Driven Culture', 'The club exists strictly for learning, sharing ideas, and building through tasks. Unlike academic classes, it is not oriented around mandatory attendance.'],
  ['Policy 3', 'Time Fairness', 'The most important club meetings, sessions or activities that require most of the members or many students must be attempted to be done during college hours, i.e. 7:10 to 5:30, as it gives a fair opportunity for all students to attend them, including the day scholars.'],
]

export default function Policies() {
  return (
    <section className="sec" id="policies">
      <p className="kk">Club policies</p>
      <h2>How the club runs</h2>
      <div className="three pol">
        {POLICIES.map(([n, t, d]) => (
          <div className="tb" key={n}><small>{n}</small><h3>{t}</h3><p>{d}</p></div>
        ))}
      </div>
    </section>
  )
}
