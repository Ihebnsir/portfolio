import { Link } from 'react-router-dom';
import {
  BackLink, Callout, Card, CardGrid, DetailHeader, DetailPage, ExternalButton,
  Flow, Points, Section, Sections, Tags, TagGroups,
} from '../components/detail/DetailParts';
import ProjectPager from '../components/projects/ProjectPager';
import ProjectVisual from '../components/projects/ProjectVisual';
import { beeCodersExperience } from '../data/experiences';
import skillBridgeProject from '../data/projects';

const roles = [
  { title: 'Learner', items: ['Discover training programs', 'Reserve formations', 'Track progress', 'Manage attendance', 'Receive notifications', 'Real-time messaging', 'Access certificates'] },
  { title: 'Training Center', items: ['Manage center profile', 'Publish training programs', 'Manage learners', 'Handle reservations', 'Track attendance', 'Communication hub', 'Send notifications'] },
  { title: 'Administrator', items: ['User management', 'Center management', 'Content moderation', 'Dispute resolution', 'System notifications', 'Platform administration', 'Analytics & monitoring'] },
];

const architectureLayers = [
  { title: 'Users', tags: ['Learner', 'Training Center', 'Admin'] },
  { title: 'Frontend', tags: ['React.js', 'React Router', 'Tailwind CSS'] },
  { title: 'Communication', tags: ['REST API', 'Socket.IO'] },
  { title: 'Backend', tags: ['Node.js', 'Express.js'] },
  { title: 'Database', tags: ['MongoDB'] },
];

const architectureServices = [
  { title: 'External Services', items: ['Supabase Storage', 'Nodemailer', 'n8n Workflows', 'AI Agent', 'Webhooks'] },
  { title: 'Deployment', items: ['Frontend → Netlify', 'Backend → Render', 'Version Control → Git/GitHub'] },
];

const frontendPoints = [
  { title: 'React Component Architecture', text: 'Modular, reusable components for training cards, user forms, real-time messaging interfaces and role-specific dashboards.' },
  { title: 'React Router', text: 'Client-side routing for seamless navigation between training discovery, reservations, progress tracking and user-specific sections.' },
  { title: 'Protected Routes', text: 'Role-aware route guards ensure learners, training centers and administrators see only their authorized interfaces and data.' },
  { title: 'Responsive UI with Tailwind CSS', text: 'Mobile-first design ensuring the platform works seamlessly on phones, tablets and desktops.' },
  { title: 'State Management', text: 'Efficient API communication and component state handling for real-time updates and notifications.' },
  { title: 'Real-Time UI Updates', text: 'Socket.IO integration for live messaging, notifications and attendance updates without page refreshes.' },
];

const backendGroups = [
  { title: 'Authentication & Users', items: ['User registration & login', 'JWT token management', 'Password recovery', 'Role assignment'] },
  { title: 'Training Management', items: ['Training program CRUD', 'Program filtering & search', 'Program details', 'Session management'] },
  { title: 'Reservations & Attendance', items: ['Reservation creation', 'Reservation management', 'Attendance tracking', 'Learner progress'] },
  { title: 'Communication & Notifications', items: ['Real-time messaging', 'Notification management', 'Email notifications', 'Broadcast messaging'] },
  { title: 'Certificates & Files', items: ['PDF certificate generation', 'Certificate issuance', 'File upload handling', 'Secure file access'] },
  { title: 'Administrative', items: ['User management', 'Training center management', 'Content moderation', 'Analytics & reporting'] },
];

const securityPoints = [
  { title: 'JWT Authentication', text: 'Secure token-based authentication with expiration and refresh mechanisms for stateless API security.' },
  { title: 'Role-Based Access Control (RBAC)', text: 'Three distinct user roles with granular permissions: Learner, Training Center, and Administrator, each with role-specific routes and data access.' },
  { title: 'Protected Routes', text: 'Frontend and backend route protection ensures unauthorized users cannot access role-specific features or data.' },
  { title: 'Password Recovery', text: 'Secure password reset workflow via email verification links with time-limited token expiration.' },
  { title: 'Secure File Access', text: 'Private Supabase Storage with controlled file uploads and downloads, ensuring only authorized users access sensitive documents and certificates.' },
  { title: 'API Protection', text: 'Backend API endpoints are protected with authentication middleware, preventing unauthorized access and data exposure.' },
];

const realtimeFlow = ['User Connects', 'Socket.IO Server', 'Real-Time Event', 'Message/Notification', 'Other Users Receive'];

const storagePoints = [
  { title: 'Private Bucket Architecture', text: 'Private Supabase Storage buckets ensure files are protected and only accessible to authorized users.' },
  { title: 'File Uploads', text: 'Learners and training centers can upload training materials, documents and certificates to their respective private buckets.' },
  { title: 'Secure Access', text: 'File access is controlled through role-based permissions, ensuring learners can only access their own files and training center content.' },
  { title: 'Document Management', text: 'Centralized file management for training resources, attendance documentation, learner submissions and course materials.' },
];

const aiFlow = ['SkillBridge', 'Webhook / API', 'n8n Workflow', 'AI Agent', 'Automated Processing', 'Application Action'];

const aiPoints = [
  { title: 'Webhook Integration', text: 'n8n receives webhooks from SkillBridge when specific events occur, triggering automated workflows.' },
  { title: 'API Integrations', text: 'n8n connects SkillBridge to external APIs for additional processing, data enrichment and third-party service integration.' },
  { title: 'AI Agent', text: 'AI-assisted support helps users answer questions, discover relevant information and navigate platform functionality.' },
  { title: 'Automation', text: 'Selected workflows are automated to improve user experience and operational efficiency across the platform.' },
];

const deployment = [
  { label: 'Frontend', value: 'Netlify', text: 'Hosted React application with automatic deployments from GitHub.' },
  { label: 'Backend', value: 'Render', text: 'Node.js + Express API server with automated deployments and scaling.' },
  { label: 'Version Control', value: 'Git / GitHub', text: 'Source code management and collaboration with automated CI/CD workflows.' },
];

function SkillBridgeProject() {
  const project = skillBridgeProject;

  return (
    <DetailPage>
      <BackLink to="/#projects">Back to projects</BackLink>

      <DetailHeader
        status={project.status}
        live={project.statusTone === 'live'}
        title="SkillBridge"
        meta="Full-Stack E-Learning & Training Platform"
        context={(
          <>
            Built during my internship at <Link className="text-link" to="/#experience">{beeCodersExperience.organization}</Link>
            {' '}as a {beeCodersExperience.title} ({beeCodersExperience.date}).
          </>
        )}
        summary={[
          'SkillBridge is a Full-Stack web platform that connects learners with training centers in Tunisia through a centralized digital learning and training ecosystem.',
          'The platform combines training discovery, reservations, learner progress tracking, attendance management, real-time communication, notifications, certificate generation, secure authentication and administrative management in a single application.',
        ]}
        actions={(
          <ExternalButton primary href={project.liveUrl} label="Open SkillBridge live demo (opens in a new tab)">
            Live demo
          </ExternalButton>
        )}
        visual={<ProjectVisual slug={project.slug} priority />}
      />

      <Sections>
        <Section id="sb-overview-title" kicker="Project overview" title="Three Distinct User Environments">
          <CardGrid columns={3}>
            {roles.map((role) => (
              <Card key={role.title} title={role.title}><Points items={role.items} /></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="sb-problem-title" title="Problem and solution" hiddenTitle>
          <CardGrid columns={2}>
            <Card label="The problem" title="Fragmented Training Ecosystem">
              <p>
                Training discovery and management across multiple platforms creates friction. Learners face challenges discovering suitable programs, managing registrations and reservations across different channels. Training centers struggle with scattered communication, manual registration processes, attendance tracking and learner progress monitoring. Administrative oversight is difficult without centralized data.
              </p>
            </Card>
            <Card label="The solution" title="Unified Digital Platform">
              <p>
                SkillBridge centralizes all training workflows into a single, secure platform. Learners discover and reserve training in one place. Training centers publish programs and manage learners through a dedicated interface. Administrators oversee the entire ecosystem with real-time visibility. One login. One place. One ecosystem connecting learners, training centers and platform administrators.
              </p>
            </Card>
          </CardGrid>
        </Section>

        <Section id="sb-features-title" kicker="Core features" title="Platform Capabilities">
          <CardGrid>
            {project.highlights.map((feature) => (
              <Card key={feature.title} title={feature.title}><p>{feature.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="sb-stack-title" kicker="Technical stack" title="Architecture & Technologies">
          <TagGroups groups={project.stackGroups} />
        </Section>

        <Section id="sb-skills-title" kicker="Engineering skills" title="Demonstrated Technical Expertise">
          <Tags items={project.engineeringSkills} label="Engineering skills" />
        </Section>

        <Section id="sb-architecture-title" kicker="System architecture" title="Application Flow & Infrastructure">
          <div className="sb-architecture">
            <Flow label="Application layers, from users to database" items={architectureLayers} />
            <CardGrid columns={2}>
              {architectureServices.map((group) => (
                <Card key={group.title} title={group.title}><Tags items={group.items} /></Card>
              ))}
            </CardGrid>
          </div>
        </Section>

        <Section
          id="sb-frontend-title"
          kicker="Frontend engineering"
          title="React Application Architecture"
          lead="The frontend uses React to build a responsive, component-driven user interface that adapts to the needs of three distinct user roles: learners, training centers, and administrators."
        >
          <CardGrid columns={3}>
            {frontendPoints.map((point) => (
              <Card key={point.title} title={point.title}><p>{point.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section
          id="sb-backend-title"
          kicker="Backend engineering"
          title="Node.js & Express REST API"
          lead="The backend is built with Node.js and Express, handling authentication, authorization, user management, training operations, reservations, notifications and real-time communication."
        >
          <CardGrid columns={3}>
            {backendGroups.map((group) => (
              <Card key={group.title} title={group.title}><Points items={group.items} /></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="sb-security-title" kicker="Security & authentication" title="Protecting Access & User Data">
          <CardGrid columns={3}>
            {securityPoints.map((point) => (
              <Card key={point.title} title={point.title}><p>{point.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="sb-realtime-title" kicker="Real-time communication" title="WebSocket-Based Messaging & Notifications">
          <Flow label="Real-time event flow" items={realtimeFlow} row />
          <div className="detail-prose">
            <p>
              Socket.IO enables persistent, bi-directional communication between the server and connected clients. The platform uses Socket.IO for real-time messaging between learners and training centers, instant notifications for reservations and attendance updates, and live dashboard updates without requiring page refreshes.
            </p>
          </div>
        </Section>

        <Section
          id="sb-database-title"
          kicker="Database & data"
          title="MongoDB Data Management"
          lead="MongoDB is the primary database, storing all platform data including user profiles, training programs, reservations, attendance records, messages, notifications and certificates."
        >
          <div className="detail-prose">
            <p>
              The database supports flexible document storage for user data, training center information, learner profiles, program details, reservation records, attendance logs, conversation history, notification preferences and certificate records.
            </p>
          </div>
        </Section>

        <Section id="sb-storage-title" kicker="Secure file storage" title="Supabase Storage with Private Buckets">
          <CardGrid columns={2}>
            {storagePoints.map((point) => (
              <Card key={point.title} title={point.title}><p>{point.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section
          id="sb-ai-title"
          kicker="AI & automation"
          title="n8n Workflows & AI Integration"
          lead="n8n integration enables sophisticated automation workflows connecting SkillBridge with AI services and external systems."
        >
          <Flow label="Automation flow" items={aiFlow} row />
          <CardGrid columns={2}>
            {aiPoints.map((point) => (
              <Card key={point.title} title={point.title}><p>{point.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Section id="sb-deployment-title" kicker="Deployment & DevOps" title="Production Infrastructure">
          <CardGrid columns={3}>
            {deployment.map((item) => (
              <Card key={item.label} label={item.label} title={item.value}><p>{item.text}</p></Card>
            ))}
          </CardGrid>
        </Section>

        <Callout id="sb-demo-title" title="Experience SkillBridge">
          <p>View the platform in action with the live demo deployment.</p>
          <div className="action-row">
            <ExternalButton primary href={project.liveUrl} label="Open SkillBridge live demo (opens in a new tab)">
              Live Demo
            </ExternalButton>
          </div>
        </Callout>
      </Sections>

      <ProjectPager currentSlug={project.slug} />
    </DetailPage>
  );
}

export default SkillBridgeProject;
