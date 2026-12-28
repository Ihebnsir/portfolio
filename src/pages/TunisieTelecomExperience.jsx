import {
  BackLink, Callout, Card, CardGrid, DetailHeader, DetailPage, ExternalButton,
  Flow, Points, Section, Sections, Tags,
} from '../components/detail/DetailParts';
import tunisieTelecomExperience from '../data/experiences';

const reportUrl = `${process.env.PUBLIC_URL}/documents/tunisie-telecom-internship-report.pdf`;

function ReportButton({ primary = false }) {
  return (
    <ExternalButton primary={primary} href={reportUrl} label="View the full internship report (PDF, opens in a new tab)">
      View full report
    </ExternalButton>
  );
}

function TunisieTelecomExperience() {
  const exp = tunisieTelecomExperience;
  const network = exp.accessNetworkArchitecture;

  return (
    <DetailPage>
      <BackLink to="/#experience">Back to experience</BackLink>

      <DetailHeader
        status="Internship"
        title="Telecommunications Engineering Internship"
        meta={<>Tunisie Télécom — Regional Directorate, Sfax · July 2026</>}
        summary={[exp.description, exp.detailedOverview]}
        actions={<ReportButton primary />}
      />

      <Sections>
        <Section id="tt-overview-title" kicker="Internship overview" title="Professional Context">
          <CardGrid columns={3}>
            <Card label="Organization" title={exp.organization}><p>Regional Directorate, Sfax, Tunisia</p></Card>
            <Card label="Duration" title={exp.date}><p>{exp.period}</p></Card>
            <Card label="Focus Areas" title={exp.category}><p>Access Network • Maintenance • IP-MSAN</p></Card>
          </CardGrid>
        </Section>

        <Section id="tt-network-title" kicker="Technical foundation" title="Access Network Architecture" lead={network.description}>
          <Flow
            label="Access network hierarchy, from the main distribution frame to the subscriber"
            items={network.hierarchy.map((level) => ({ title: level.level, detail: level.fullName, text: level.description }))}
          />
          <CardGrid columns={3}>
            {network.cableTypes.map((cable) => (
              <Card key={cable.type} title={cable.type}><p>{cable.description}</p></Card>
            ))}
          </CardGrid>
          <h3 className="detail-subhead">Key Infrastructure Elements</h3>
          <Tags items={network.keyPoints} label="Key infrastructure elements" />
        </Section>

        <Section id="tt-maintenance-title" kicker="Field experience" title="Network Maintenance & Troubleshooting" lead={exp.networkMaintenance.description}>
          <h3 className="detail-subhead">Fault Resolution Workflow</h3>
          <Flow label="Fault resolution workflow" items={exp.networkMaintenance.workflow} row />
          <CardGrid>
            {exp.networkMaintenance.procedures.map((procedure) => (
              <Card key={procedure.name} title={procedure.name}><p>{procedure.description}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="tt-equipment-title" kicker="Tools & equipment" title={exp.technicalEquipment.title} lead={exp.technicalEquipment.description}>
          <CardGrid columns={4}>
            {exp.technicalEquipment.equipment.map((item) => (
              <Card key={item.name} label={item.category} title={item.name} />
            ))}
          </CardGrid>
        </Section>

        <Section id="tt-msan-title" kicker="Network modernization" title="IP-MSAN & Access Network Evolution" lead={exp.ipMsan.description}>
          <h3 className="detail-subhead">Modern Access Architecture</h3>
          <Flow label="Modern access architecture, from the internet to the subscriber" items={exp.ipMsan.architecture} row />
          <div className="detail-prose">
            <p><strong>Role:</strong> {exp.ipMsan.role}</p>
          </div>
          <Points items={exp.ipMsan.keyCapabilities} columns />
        </Section>

        <Section id="tt-components-title" kicker="System architecture" title={exp.ipMsanComponents.title} lead={exp.ipMsanComponents.description}>
          <CardGrid columns={3}>
            {exp.ipMsanComponents.components.map((component) => (
              <Card key={component.name} title={component.name}><p>{component.description}</p></Card>
            ))}
          </CardGrid>
          <div className="detail-prose">
            <p>{exp.ipMsanComponents.note}</p>
          </div>
        </Section>

        <Section id="tt-vendor-title" kicker="Vendor exposure" title={exp.nokiaSiemensNetworks.title}>
          <div className="detail-prose">
            <p>{exp.nokiaSiemensNetworks.description}</p>
            <p>{exp.nokiaSiemensNetworks.exposure}</p>
          </div>
        </Section>

        <Section id="tt-knowledge-title" kicker="Knowledge area" title={exp.telecomKnowledge.title}>
          <Tags items={exp.telecomKnowledge.keywords} label="Telecommunications knowledge" />
        </Section>

        <Section id="tt-skills-title" kicker="Professional development" title={exp.engineeringSkillsDeveloped.title}>
          <Points items={exp.engineeringSkillsDeveloped.skills} columns />
        </Section>

        <Section id="tt-significance-title" kicker="Why this matters" title={exp.significance.title} lead={exp.significance.description}>
          <Tags items={exp.significance.areas.map((item) => item.area)} label="Areas covered" />
          <div className="detail-prose">
            <p>{exp.significance.integration}</p>
          </div>
        </Section>

        <Callout id="tt-docs-title" kicker="Official record" title="Internship Documentation">
          <p>Technical internship report covering the telecommunications access network, maintenance and troubleshooting procedures, and IP-MSAN technology studied during my internship at Tunisie Télécom — Sfax.</p>
          <article className="card">
            <h3>Technical Internship Report</h3>
            <p>Telecommunications Engineering Internship</p>
            <dl className="card-details">
              <div><dt>Organization:</dt><dd>Tunisie Télécom</dd></div>
              <div><dt>Location:</dt><dd>Sfax, Tunisia</dd></div>
              <div><dt>Period:</dt><dd>July 2026</dd></div>
            </dl>
            <p>Complete technical documentation of access network architecture, field maintenance procedures, fault diagnosis workflows, and IP-MSAN technology integration studied during the internship.</p>
            <div className="action-row"><ReportButton /></div>
          </article>
        </Callout>
      </Sections>

      <BackLink to="/#experience" atEnd>Back to experience</BackLink>
    </DetailPage>
  );
}

export default TunisieTelecomExperience;
