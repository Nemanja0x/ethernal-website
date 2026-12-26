const studios = [
  {
    id: 'venture', name: 'Venture Studio', title: 'We build companies.',
    body: 'We turn ideas into products and build independent technology companies.',
    link: 'Explore Venture Studio', subject: 'Venture Studio',
    icon: 'M5 31 31 5M12 5h19v19M5 18V5h7M31 24v7H18'
  },
  {
    id: 'engineering', name: 'Engineering Studio', title: 'We engineer complex systems.',
    body: 'We design, build and secure complex systems alongside our partners.',
    link: 'Explore Engineering Studio', subject: 'Engineering Studio',
    icon: 'M2 11 18 3l16 8-16 8zM2 18l16 8 16-8M2 25l16 8 16-8'
  }
];

export default function Studios() {
  return <section className="studios" id="studios" aria-labelledby="studios-title">
    <div className="section-wrap studio-grid">
      <div className="eyebrow">Our studios</div>
      <h2 className="studio-heading" id="studios-title">One team. <span>Two studios.</span></h2>
      {studios.map(s => <article key={s.id} id={s.id}>
        <div className="studio-name">
          <svg aria-hidden="true" width="31" height="31" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={s.icon}/></svg>
          <h3>{s.name}</h3>
        </div>
        <h4>{s.title}</h4>
        <p>{s.body}</p>
        <a href={'/'+s.id}>{s.link} <span className="action-icon" aria-hidden="true"></span></a>
      </article>)}
    </div>
  </section>
}
