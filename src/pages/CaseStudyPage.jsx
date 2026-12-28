import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import {
  BackLink, Callout, Card, CardGrid, DetailHeader, DetailPage, ExternalButton,
  Points, Section, Sections, Steps, TagGroups,
} from '../components/detail/DetailParts';
import ProjectPager from '../components/projects/ProjectPager';
import ProjectVisual from '../components/projects/ProjectVisual';
import { getProjectBySlug } from '../data/projects';

function headerActions(project, name) {
  const actions = [];
  if (project.downloadUrl) {
    actions.push(
      <ExternalButton key="download" primary href={project.downloadUrl} label={`Download ${name} for Android (opens in a new tab)`}>
        Download
      </ExternalButton>,
    );
  }
  if (project.sourceUrl) {
    actions.push(
      <ExternalButton key="source" href={project.sourceUrl} label={`${name} source code on GitHub (opens in a new tab)`}>
        Source code
      </ExternalButton>,
    );
  }
  if (project.liveUrl) {
    actions.push(
      <ExternalButton key="live" primary={actions.length === 0} href={project.liveUrl} label={`${name} live demo (opens in a new tab)`}>
        Live demo
      </ExternalButton>,
    );
  }
  return actions.length > 0 ? actions : null;
}

function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (!project) return undefined;
    const previousTitle = document.title;
    document.title = `${project.shortName || project.name} | Case study | Iheb Ncir`;
    return () => { document.title = previousTitle; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const name = project.shortName || project.name;

  return (
    // key: a fresh page (and fresh scroll reveals) for each project
    <DetailPage key={project.slug}>
      <BackLink to="/#projects">Back to projects</BackLink>

      <DetailHeader
        status={project.status}
        live={project.statusTone === 'live'}
        title={project.name}
        meta={project.category}
        summary={project.intro}
        actions={headerActions(project, name)}
        visual={<ProjectVisual slug={project.slug} priority />}
        facts={project.metrics}
      />

      <Sections>
        {project.problem && project.solution && (
          <Section id="cs-problem-title" title="Problem and solution" hiddenTitle>
            <CardGrid columns={2}>
              <Card label="The problem" title={project.problem.title}><p>{project.problem.text}</p></Card>
              <Card label="The solution" title={project.solution.title}><p>{project.solution.text}</p></Card>
            </CardGrid>
          </Section>
        )}

        {project.lab && (
          <Section id="cs-lab-title" kicker="Lab topology" title="Four machines, one isolated network.">
            <CardGrid columns={4}>
              {project.lab.map((machine) => (
                <Card key={machine.role} label={machine.role} title={machine.name} featured={machine.tone === 'attacker'}>
                  <p>{machine.text}</p>
                </Card>
              ))}
            </CardGrid>
          </Section>
        )}

        {project.pipeline && (
          <Section id="cs-pipeline-title" kicker="Pipeline" title="How it works, step by step.">
            <Steps items={project.pipeline} />
          </Section>
        )}

        <Section id="cs-built-title" kicker="What I built" title="Core capabilities.">
          <CardGrid>
            {project.highlights.map((feature) => (
              <Card key={feature.title} title={feature.title}><p>{feature.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        {project.gallery && (
          <Section id="cs-gallery-title" kicker="Screenshots" title="On the phone.">
            <ul className="gallery">
              {project.gallery.map((shot) => (
                <li key={shot.src}>
                  <figure className="gallery-item">
                    <div className="phone">
                      <img
                        src={shot.src}
                        srcSet={shot.srcSet}
                        sizes="(min-width: 1024px) 260px, 45vw"
                        width={shot.width}
                        height={shot.height}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.security && (
          <Section id="cs-security-title" kicker="Security and quality" title="Audited, tested, verifiable.">
            <CardGrid columns={2}>
              {project.security.map((item) => (
                <Card key={item.title} title={item.title}><p>{item.text}</p></Card>
              ))}
            </CardGrid>
          </Section>
        )}

        <Section id="cs-challenges-title" kicker="Engineering challenges" title="The hard parts.">
          <CardGrid columns={3}>
            {project.challenges.map((challenge) => (
              <Card key={challenge.title} title={challenge.title}><p>{challenge.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        {project.sideWork && (
          <Section id="cs-side-title" kicker="Side work" title="Explored, not shipped." lead={`Note: ${project.sideWork.note}`}>
            <CardGrid columns={2}>
              {project.sideWork.items.map((item) => (
                <Card key={item.title} title={item.title}><p>{item.text}</p></Card>
              ))}
            </CardGrid>
          </Section>
        )}

        <Section id="cs-stack-title" kicker="Technical stack" title="Tools and technologies.">
          <TagGroups groups={project.stackGroups} />
        </Section>

        {project.callout && (
          <Callout id="cs-callout-title" kicker={project.callout.label} title={project.callout.title}>
            <Points items={project.callout.points} />
          </Callout>
        )}

        {project.links && (
          <Callout id="cs-links-title" title={project.links.title}>
            <p>{project.links.text}</p>
            <div className="action-row">
              {project.downloadUrl && (
                <ExternalButton primary href={project.downloadUrl} label={`Download ${name} for Android 7 and later (opens in a new tab)`}>
                  Download for Android
                </ExternalButton>
              )}
              {project.sourceUrl && (
                <ExternalButton href={project.sourceUrl} label={`${name} source code and audit report on GitHub (opens in a new tab)`}>
                  Source code and audit report
                </ExternalButton>
              )}
            </div>
          </Callout>
        )}
      </Sections>

      <ProjectPager currentSlug={project.slug} />
    </DetailPage>
  );
}

export default CaseStudyPage;
