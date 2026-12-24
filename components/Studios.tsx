const studios = [
  {
    id: 'venture', name: 'Venture Studio', title: 'We build companies.',
    body: 'We test ideas with potential customers, build the first product and bring together the team that will grow it into an independent technology company.',
    link: 'Explore Venture Studio', subject: 'Venture Studio',
    icon: 'M5 31 31 5M12 5h19v19M5 18V5h7M31 24v7H18'
  },
  {
    id: 'engineering', name: 'Engineering Studio', title: 'We engineer complex systems.',
    body: 'We work with partners to design architectures, build production systems and audit the code and protocols their products depend on.',
    link: 'Explore Engineering Studio', subject: 'Engineering Studio',
    icon: 'M2 11 18 3l16 8-16 8zM2 18l16 8 16-8M2 25l16 8 16-8'
  }
];

export default function Studios() {
  return <section className="studios" aria-label="Our studios">
    <div className="section-wrap studio-grid">
      {studios.map(s => <article key={s.id} id={s.id}>
        <div className="studio-name">
          <svg aria-hidden="true" width="31" height="31" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={s.icon}/></svg>
          <h2>{s.name}</h2>
        </div>
        <h3>{s.title}</h3>
        <p>{s.body}</p>
        <a href={'/'+s.id}>{s.link} ↗</a>
      </article>)}
    </div>
  </section>
}
