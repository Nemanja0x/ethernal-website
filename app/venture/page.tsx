import StudioPage,{Block} from '@/components/StudioPage';
import ProjectLogo from '@/components/ProjectLogo';
import { projects } from '@/components/projects';
export const metadata={title:'Venture Studio | Ethernal'};
const stages = [
  {
    name: 'Discover',
    description: 'Identify real problems worth solving.',
    icon: <><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10a3 3 0 0 1 3-3"/></>
  },
  {
    name: 'Validate',
    description: 'Test our assumptions with potential customers and assess market demand.',
    icon: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>
  },
  {
    name: 'Build',
    description: 'Turn validated ideas into working products.',
    icon: <path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>
  },
  {
    name: 'Launch',
    description: 'Bring products to market and learn from early customers.',
    icon: <><path d="M8 14C9 8 15 2 22 2c0 7-6 13-12 14l-2-2Zm1-4-5 .5L2 14l6 .1M14 15l-.5 5L10 22v-6M6 17c-2 0-3 2-3.5 4.5C5 21 7 20 7 18"/><circle cx="16" cy="8" r="1.6"/></>
  },
  {
    name: 'Scale',
    description: 'Grow the team, expand the business and establish an independent company.',
    icon: <path d="m2 15 7-7 4 4 8-8m-6 0h6v6M5 20v-3m6 3v-6m6 6v-7"/>
  }
];

export default function Venture(){
  const ventures = projects.filter(project => project.studio === 'Venture Studio');
  return <StudioPage venture>
    <section id="ventures" className="section-wrap chapter venture-strip">
      <p className="eyebrow">Our portfolio</p>
      <h2>Our Ventures</h2>
      <ul>
        {ventures.map(({name, logo, area}) => (
          <li key={name}>
            <ProjectLogo file={logo}/>
            <div><h3>{name}</h3><span>{area}</span></div>
          </li>
        ))}
      </ul>
      <a className="button button-outline" href="/projects#venture">Explore our ventures <span className="action-icon" aria-hidden="true"></span></a>
    </section>
    <section className="section-wrap chapter venture-approach">
      <p className="eyebrow">Our approach</p>
      <h2>Two Ways We Build</h2>
      <div className="venture-models">
        <article>
          <h3>Our Own Ventures</h3>
          <p>We identify real-world problems, validate our ideas and build independent technology companies.</p>
        </article>
        <article>
          <h3>Co-founding Ventures</h3>
          <p>We partner with founders who bring market expertise, sharing engineering, product development and ownership.</p>
        </article>
      </div>
    </section>
    <section className="section-wrap chapter venture-process" id="how-we-build" aria-labelledby="build-heading">
      <p className="eyebrow">How we build</p>
      <h2 id="build-heading">From an idea to an independent company.</h2>
      <ol role="list">
        {stages.map(({name, description, icon}) => (
          <li key={name}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{icon}</svg>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
    <Block label="Why Ethernal" title="Engineers at the Founding Table">
      <p>Our ventures are built by university professors, researchers and senior engineers with decades of experience in mission-critical systems.</p>
      <a className="button button-outline" href="/about">About Ethernal <span className="action-icon" aria-hidden="true"></span></a>
    </Block>
    <Block id="investors" label="For investors" title="Invest in what’s next.">
      <p>We welcome investors who share our vision of building technology companies grounded in engineering excellence, scientific research and industry experience.</p>
    </Block>
  </StudioPage>
}
