import ExpertiseArt from './ExpertiseArt';

const expertise = [
  {
    area: 'distributed',
    title: 'Distributed Systems',
    summary: 'Resilient architectures, distributed platforms and high-performance infrastructure.',
    skills: ['High-performance computing', 'Real-time data processing',
      'Fault tolerance and high availability', 'Mission-critical infrastructure']
  },
  {
    area: 'ai',
    title: 'Artificial Intelligence',
    summary: 'AI security, model fine-tuning and intelligent agents.',
    skills: ['AI security', 'Model fine-tuning', 'AI agents and multi-agent systems',
      'Enterprise AI integration']
  },
  {
    area: 'blockchain',
    title: 'Blockchain Engineering',
    summary: 'Protocol engineering, interoperability, execution environments and smart contracts.',
    skills: ['Layer 1 and Layer 2 infrastructure', 'Consensus and execution engines',
      'Cross-chain interoperability', 'Smart contracts and payments']
  },
  {
    area: 'security',
    title: 'Security & Audits',
    summary: 'Security assessments, protocol and smart contract audits.',
    skills: ['Protocol and smart contract audits', 'AI security assessments',
      'Architecture reviews', 'Threat modeling']
  }
] as const;

export default function ExpertiseItems({ detailed = false }: { detailed?: boolean }) {
  return expertise.map(({ area, title, summary, skills }) => (
    <article key={area} className="expertise-item">
      <ExpertiseArt area={area} />
      <h3>{title}</h3>
      {detailed ? (
        <ul role="list">
          {skills.map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      ) : (
        <p>{summary}</p>
      )}
    </article>
  ));
}
