import StudioPage,{Block,List,Email} from '@/components/StudioPage';
export const metadata={title:'Venture Studio | Ethernal'};
export default function Venture(){
  return <StudioPage venture>
    <Block label="Our approach" title="Two Ways We Build">
      <List rows={[
        ['Our Own Ventures','When we see the same problem across different projects, we talk to the people facing it. If a prototype solves it, we build a company around it.'],
        ['Co-founding Ventures','You bring first-hand knowledge of a market and its customers. We join as technical co-founders, sharing product decisions, engineering work and ownership.']
      ]}/>
    </Block>
    <Block id="ventures" label="Our ventures" title="Skyline">
      <h3>Moving digital assets across networks</h3>
      <p>Skyline connects networks that use different transaction models. Its bridge lets people move assets between Cardano, Apex Fusion, Base and BNB Chain.</p>
      <Email label="Meet the Skyline Team"/>
      <a className="button button-outline" href="/projects#venture">View All Ventures →</a>
    </Block>
    <Block label="For investors" title="Invest in Engineering-Driven Ventures.">
      <p>Tell us which markets and company stages you invest in. We can introduce you to the founders and walk you through the product, its technical risks and the next milestone.</p>
      <Email label="Explore Investment Opportunities"/>
    </Block>
    <Block label="How we build" title="From an idea to an independent company.">
      <List rows={[
        ['Discover','Find out how people handle the problem today and what it costs them.'],
        ['Validate','Put a prototype in front of potential customers and test willingness to pay.'],
        ['Build','Develop the smallest product that solves the core problem.'],
        ['Launch','Work with the first customers and see what brings them back.'],
        ['Scale','Recruit a dedicated team and give it ownership of the product and business.']
      ]}/>
    </Block>
    <Block label="Why Ethernal" title="Engineers at the founding table.">
      <p>Our founders teach at the University of Novi Sad. Our engineers have worked on power grids, blockchain protocols and cross-chain infrastructure. We bring that experience to the earliest product decisions and stay involved as the company grows.</p>
    </Block>
  </StudioPage>
}
