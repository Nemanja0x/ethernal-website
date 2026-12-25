import StudioPage,{Block,List,Email} from '@/components/StudioPage';
export const metadata={title:'Engineering Studio | Ethernal'};
export default function Engineering(){
  return <StudioPage>
    <Block id="services" label="Expertise" title="What We Engineer">
      <List rows={[
        ['Distributed Systems','We design how services communicate, replicate data and recover when a node fails or the network splits.'],
        ['Artificial Intelligence','We fine-tune models on domain data, build agents that use your tools and test their security against prompt injection and unauthorized actions.'],
        ['Blockchain Engineering','We implement consensus protocols, execution environments, cross-chain bridges and smart contracts.'],
        ['Security & Audits','We review architecture, protocol assumptions and code, then work with your team to verify fixes.']
      ]}/>
    </Block>
    <Block label="Selected projects" title="Engineering in practice.">
      <List rows={[
        ['Apex Fusion','Bridge infrastructure connects UTXO and EVM environments. The engineering challenge is keeping transfers consistent across different finality rules.'],
        ['Project Mandala','The BIS Innovation Hub and its partners explored how to automate compliance checks for cross-border payments.']
      ]}/>
    </Block>
    <Block label="Independent review" title="Security & Audits">
      <p>Send us your architecture, repository scope and release timeline. We’ll identify what to review, agree on the threat model and document each finding with its impact and a recommended fix.</p>
      <a className="button button-outline" href="/audits">Explore Security Audits →</a>
      <Email label="Request an Audit"/>
    </Block>
    <Block label="Working together" title="How we deliver.">
      <List rows={[
        ['Define the problem','Agree on constraints, failure scenarios and measurable acceptance criteria.'],
        ['Test the design','Prototype the riskiest component and benchmark it under realistic conditions.'],
        ['Build and deploy','Integrate with your stack, test recovery paths and prepare monitoring and operational documentation.']
      ]}/>
    </Block>
  </StudioPage>
}
