// Portrait phone screenshot exported as <name>-360.webp and <name>-720.webp.
const phoneShot = (folder, name, height720, alt, caption) => ({
  src: `${process.env.PUBLIC_URL}/projects/${folder}/${name}-720.webp`,
  srcSet: `${process.env.PUBLIC_URL}/projects/${folder}/${name}-360.webp 360w, ${process.env.PUBLIC_URL}/projects/${folder}/${name}-720.webp 720w`,
  width: 720,
  height: height720,
  alt,
  caption,
});

const sentinelGallery = [
  phoneShot('sentinel', '1-home', 1600, 'Sentinel home screen, interface in French: the phone audit gives a score of 80 out of 100 and suggests turning off developer options and USB debugging, worth 10 points each.', 'Phone audit score'),
  phoneShot('sentinel', '2-links', 1440, 'Sentinel Links screen, interface in French: a field to paste a link or a message to check, with options to scan a QR code, read a QR code from an image and share Wi-Fi as a QR code.', 'Link checker and QR tools'),
  phoneShot('sentinel', '3-qr-apk', 1427, 'Links screen scrolled down, interface in French: QR scanning from the camera or from a screenshot, an option to turn on automatic protection through the firewall, and a note that checks run on the phone and nothing is sent or stored.', 'QR codes, even from a screenshot'),
  phoneShot('sentinel', '4-firewall', 1600, 'Sentinel DNS firewall screen, interface in French: the firewall is on, DNS queries go to Quad9 encrypted with DNS-over-TLS, counters show analyzed and blocked queries by category, and an option analyzes which sites an app contacts.', 'Local DNS firewall'),
];

const sentinelProject = {
  id: 'sentinel',
  slug: 'sentinel',
  route: '/projects/sentinel',
  name: 'Sentinel',
  category: 'Mobile security / Android / Flutter',
  status: 'Released',
  statusTone: 'live',
  description: 'Android mobile security app that protects the phone without sending the user\'s data to the internet. No account, no ads, no trackers.',
  intro: [
    'Sentinel is an Android security app that protects the phone without sending the user\'s data to the internet. There is no account, no ads and no trackers.',
    'It is a personal project that I designed and built myself, from the first idea to the public release. Signed builds for Android 7 and later are downloadable from GitHub; the app is not on the Play Store.',
  ],
  downloadUrl: 'https://github.com/Ihebnsir/sentinel/releases/latest',
  sourceUrl: 'https://github.com/Ihebnsir/sentinel',
  image: {
    ...sentinelGallery[0],
    alt: 'Sentinel home screen showing a phone security score of 80 out of 100',
    device: 'phone',
  },
  gallery: sentinelGallery,
  featuredTechnologies: ['Flutter', 'Dart', 'Kotlin', 'Android', 'OWASP MASVS', 'GitHub Actions'],
  features: [
    'Phone audit with a score out of 100',
    'Local DNS firewall blocking ~580,000 malicious and tracker domains',
    'Encrypted vault: Argon2id + AES-256-GCM',
    'Link checker and anti-scam QR scanner',
    'Installed-app and spyware analysis',
    'Self-audited against OWASP MASVS v2',
  ],
  metrics: [
    { value: '~580,000', label: 'Malicious and tracker domains blocked on the phone' },
    { value: '15 / 18', label: 'Audit findings fixed (OWASP MASVS v2), 3 risks accepted and justified' },
    { value: '1,000+', label: 'Automated tests (Flutter + Kotlin)' },
    { value: '0', label: 'Accounts, ads or trackers' },
  ],
  highlights: [
    { number: '01', title: 'Phone audit', text: 'A security score out of 100 based on the screen lock, root, security patches, developer options and more.' },
    { number: '02', title: 'Installed-app analysis', text: 'Flags fake apps and known spyware from an IOC list, and shows which apps can access the camera, microphone or location.' },
    { number: '03', title: 'Link checker', text: 'Detects brand impersonation (banks, La Poste…), suspicious extensions, punycode and shortened links.' },
    { number: '04', title: 'Anti-scam QR scanner', text: 'Works from the camera or a screenshot and warns about WhatsApp or Telegram links asking for a code, booby-trapped .apk files, fake "customer service" contacts and crypto addresses.' },
    { number: '05', title: 'Local DNS firewall', text: 'Built on VpnService: blocks ~580,000 malicious and tracker domains, encrypts DNS (DNS-over-TLS / DNS-over-HTTPS) and shows which domains an app contacts.' },
    { number: '06', title: 'Encrypted vault', text: 'Passwords and documents protected with Argon2id + AES-256-GCM, the Android Keystore and biometrics, with encrypted backup.' },
    { number: '07', title: 'Password breach check', text: 'Checks passwords against Have I Been Pwned using k-anonymity.' },
    { number: '08', title: 'Built for everyone', text: 'French, Arabic (right-to-left) and English, light and dark themes, TalkBack support and large fonts.' },
  ],
  security: [
    { title: 'OWASP MASVS v2 self-audit', text: 'I audited my own app against OWASP MASVS v2: static analysis with MobSF and jadx, dynamic analysis on a rooted emulator. 18 findings: 15 fixed, 3 risks accepted and justified. The report is published with the source code.' },
    { title: 'Signed, verifiable releases', text: 'Releases are signed and the certificate fingerprint is published, so anyone can verify the APK. The code is obfuscated.' },
    { title: 'CI/CD on every change', text: 'GitHub Actions runs analysis, tests and Gitleaks secret scanning, with Dependabot for dependencies. More than 1,000 automated tests across Flutter and Kotlin.' },
    { title: 'Play Protect check in the build', text: 'An automatic check in the build makes sure no permission is flagged by Google Play Protect.' },
  ],
  challenges: [
    { title: 'A DNS firewall that runs on the phone', text: 'Android\'s VpnService lets Sentinel filter DNS locally: queries are checked on the device against ~580,000 malicious and tracker domains, and allowed queries leave encrypted over DNS-over-TLS or DNS-over-HTTPS.' },
    { title: 'Vault encryption: Argon2id + Keystore', text: 'The vault combines Argon2id and AES-256-GCM with the Android Keystore and biometric unlock, and backups are encrypted too.' },
    { title: 'Breach checks with k-anonymity', text: 'Passwords are checked against Have I Been Pwned with k-anonymity: only a short prefix of the password\'s hash is sent, never the password itself.' },
    { title: 'Removing SMS analysis', text: 'Automatic SMS analysis did not have enough real data behind it for a reliable model, and Play Protect blocked it outside the Play Store. I removed it and put the effort into more useful tools: the link checker and the QR scanner.' },
    { title: 'Releases you can verify', text: 'Outside the Play Store, users need another way to trust the APK. Releases are signed, the certificate fingerprint is published so anyone can check it, and the code is obfuscated.' },
  ],
  sideWork: {
    note: 'Not used by the current version of the app.',
    items: [
      { title: 'Secured FastAPI backend', text: 'Deployed with Docker on Render, with PostgreSQL on Neon, least-privilege roles, anonymization and rate limiting behind Cloudflare.' },
      { title: 'Machine-learning pipeline', text: 'An ML pipeline built with scikit-learn.' },
    ],
  },
  stackGroups: [
    { label: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin'] },
    { label: 'Android', items: ['VpnService', 'Keystore', 'PackageManager'] },
    { label: 'Security', items: ['OWASP MASVS', 'MobSF', 'jadx', 'Argon2id', 'AES-256-GCM'] },
    { label: 'CI/CD', items: ['GitHub Actions', 'Gitleaks', 'Dependabot'] },
    { label: 'Side work (not in the app)', items: ['Python', 'FastAPI', 'Docker', 'PostgreSQL', 'scikit-learn'] },
  ],
  callout: {
    label: 'Product decision',
    title: 'I removed a feature that could not be made reliable.',
    points: [
      'Automatic SMS analysis needed more real data than I had to build a reliable model.',
      'Play Protect blocked it outside the Play Store.',
      'I replaced it with more useful tools: the link checker and the anti-scam QR scanner.',
    ],
  },
  links: {
    title: 'Try Sentinel',
    text: 'Download the signed APK (Android 7 and later) or read the source code and the audit report.',
  },
};

const secuLensProject = {
  id: 'seculens',
  slug: 'seculens',
  route: '/projects/seculens',
  name: 'SecuLens',
  category: 'Web security / Full-stack / AI',
  status: 'Live',
  statusTone: 'live',
  description: 'Full-stack web security assessment platform that runs 26 real security checks against a target URL.',
  overview: 'Built end-to-end, from database design to production deployment. Every finding is mapped to its CWE and OWASP Top 10 category and explained in plain language with the Gemini API.',
  intro: [
    'SecuLens is a full-stack web security assessment platform, built end-to-end from database design to production deployment. It takes a target URL and runs 26 real security checks covering HTTP headers, TLS configuration, HTML vulnerabilities, outdated JavaScript dependencies, exposed endpoints, subdomain takeover risk and more.',
    'Every finding is mapped to its CWE and OWASP Top 10 category, then explained in plain language through the Gemini API.',
  ],
  liveUrl: 'https://seculens.vercel.app',
  image: {
    src: `${process.env.PUBLIC_URL}/projects/seculens-1440.webp`,
    srcSet: `${process.env.PUBLIC_URL}/projects/seculens-720.webp 720w, ${process.env.PUBLIC_URL}/projects/seculens-1440.webp 1440w`,
    width: 1440,
    height: 740,
    alt: 'Screenshot of the SecuLens login page',
  },
  featuredTechnologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Gemini API', 'Vercel', 'Render'],
  features: [
    '26 real security checks',
    'CWE + OWASP Top 10 mapping',
    'SSRF-protected requests',
    'AI finding explanations',
    'Scan comparison engine',
    'PDF report export',
  ],
  meta: ['AI // GEMINI API', 'AUTH // JWT', 'DEPLOY // VERCEL + RENDER'],
  metrics: [
    { value: '26', label: 'Security checks per scan' },
    { value: 'CWE', label: '+ OWASP Top 10 mapping on every finding' },
    { value: 'SSRF', label: 'Guard on every outbound request' },
    { value: 'AI', label: 'Plain-language explanations via Gemini' },
  ],
  problem: {
    title: 'Security findings are hard to act on',
    text: 'Raw scanner output lists issues without context, and a scanner that sends requests on a user\'s behalf can itself be abused: pointed at internal services or at infrastructure the user does not own.',
  },
  solution: {
    title: 'A safe scanner that explains itself',
    text: 'SecuLens runs 26 real checks against a target URL, maps every finding to its CWE and OWASP Top 10 category, and explains it in plain language. Active checks are gated behind a strict localhost-only guard and every outbound request is protected against SSRF, so the scanner can never be turned against third-party infrastructure.',
  },
  pipeline: [
    { title: 'Authenticate', text: 'Users sign in with JWT authentication before submitting a target URL.' },
    { title: 'Guard the target', text: 'Every outbound request, including DNS-based lookups, passes through SSRF protection.' },
    { title: 'Run 26 checks', text: 'HTTP headers, TLS configuration, HTML vulnerabilities, outdated JS dependencies, exposed endpoints, subdomain takeover risk and more.' },
    { title: 'Gate active checks', text: 'Port scanning, file exposure and admin discovery only run behind a strict localhost-only guard.' },
    { title: 'Map and explain', text: 'Each finding is mapped to CWE and OWASP Top 10, then explained in plain language via the Gemini API.' },
    { title: 'Compare and export', text: 'The comparison engine diffs findings between scans, and results export as a PDF report.' },
  ],
  highlights: [
    { number: '01', title: '26 Security Checks', text: 'Headers, TLS, HTML vulnerabilities, outdated JS dependencies, exposed endpoints, subdomain takeover risk and more.' },
    { number: '02', title: 'CWE + OWASP Mapping', text: 'Every finding is mapped to its CWE and OWASP Top 10 category.' },
    { number: '03', title: 'SSRF Protection', text: 'Every outbound request, including DNS-based lookups, is protected against SSRF.' },
    { number: '04', title: 'AI Explanations', text: 'Gemini API explains each finding in plain language, with prompt-injection safeguards.' },
    { number: '05', title: 'Scan Comparison', text: 'A comparison engine diffs findings between scans to show what changed.' },
    { number: '06', title: 'Reports & Auth', text: 'PDF report export, JWT authentication and a responsive dark/light UI.' },
  ],
  challenges: [
    { title: 'A scanner that cannot be weaponised', text: 'Active checks (port scanning, file exposure, admin discovery) are gated behind a strict localhost-only guard, so they never run against third-party infrastructure.' },
    { title: 'SSRF on every request', text: 'Every outbound request, including DNS-based lookups, is protected against SSRF, closing the path to internal services.' },
    { title: 'Untrusted input to an LLM', text: 'Scanned content is untrusted input, so the Gemini explanations are built with prompt-injection safeguards.' },
  ],
  stackGroups: [
    { label: 'Frontend', items: ['React', 'Responsive dark/light UI'] },
    { label: 'Backend', items: ['Node.js', 'Express'] },
    { label: 'Database', items: ['MongoDB'] },
    { label: 'Security', items: ['JWT', 'SSRF protection', 'Localhost-only active checks', 'CWE / OWASP Top 10'] },
    { label: 'AI', items: ['Google Gemini API', 'Prompt-injection safeguards'] },
    { label: 'Deployment', items: ['Vercel (frontend)', 'Render (backend)'] },
  ],
  callout: {
    label: 'Responsible design',
    title: 'Built so it can never be turned against someone else\'s infrastructure.',
    points: [
      'Active checks run only behind a strict localhost-only guard.',
      'Every outbound request, including DNS-based lookups, is SSRF-protected.',
      'Scanned content is treated as untrusted input before it reaches the LLM.',
    ],
  },
};

const nidsProject = {
  id: 'nids',
  slug: 'nids',
  route: '/projects/nids',
  name: 'ML-Based Network Intrusion Detection System',
  shortName: 'NIDS',
  category: 'Security / Machine learning / Networks',
  status: 'Lab project',
  statusTone: 'lab',
  description: 'Machine-learning intrusion detection that classifies attacks from traffic behavior, built from scratch in an isolated 4-VM lab.',
  overview: 'Instead of using a downloaded dataset, I built the lab, ran the attacks, captured the traffic and engineered the features myself, then ran the model live behind a Flask dashboard.',
  intro: [
    'Signature-based intrusion detection fails against new or obfuscated attacks. This project asks whether machine learning can classify attacks from traffic behavior alone, and builds everything from scratch instead of starting from a downloaded dataset.',
    'Four virtual machines on an isolated network generate real attack traffic. Scapy turns the capture into flows, a Random Forest classifies them, and the model runs live behind a Flask dashboard.',
  ],
  featuredTechnologies: ['Python', 'scikit-learn', 'Scapy', 'pandas', 'Flask', 'tcpdump', 'Kali Linux', 'Metasploit', 'Nmap'],
  features: [
    'Isolated 4-VM attack lab',
    '41,000+ packets captured',
    '6 flow features per connection',
    'Random Forest, 5 classes',
    'Live Flask alert dashboard',
    'Custom direction feature',
  ],
  meta: ['MODEL // RANDOM FOREST', 'CAPTURE // TCPDUMP', 'LAB // VIRTUALBOX'],
  metrics: [
    { value: '41,000+', label: 'Packets captured (about 12 MB)' },
    { value: '4,042', label: 'Connections in the training set' },
    { value: '6', label: 'Features per connection' },
    { value: '~100%', label: 'Accuracy on a stratified test set' },
  ],
  problem: {
    title: 'Signatures miss what they have not seen',
    text: 'Signature-based IDS fail against new or obfuscated attacks. The goal was to see whether ML can classify attacks from traffic behavior alone, building everything from scratch instead of using a downloaded dataset.',
  },
  solution: {
    title: 'Learn attacks from behavior',
    text: 'An isolated lab produced real attack traffic, Scapy grouped the packets into flows with 6 features per connection, and a Random Forest learned to separate normal, brute-force, port-scan, exploit and web traffic. The model then ran live, raising alerts on a Flask dashboard.',
  },
  lab: [
    { role: 'Attacker', name: 'Kali Linux', tone: 'attacker', text: 'Runs Nmap port scans, Metasploit SSH brute force, the vsftpd 2.3.4 backdoor exploit, and SQLi/XSS on DVWA.' },
    { role: 'Victim 1', name: 'Metasploitable 2', tone: 'victim', text: 'Exposes SSH, FTP, HTTP and the vsftpd backdoor.' },
    { role: 'Victim 2', name: 'Ubuntu', tone: 'victim', text: 'SSH service with a weak user account.' },
    { role: 'IDS Sensor', name: 'Kali Linux', tone: 'sensor', text: 'Promiscuous mode, monitors all traffic, hosts the model and the dashboard.' },
  ],
  pipeline: [
    { title: 'Build the lab', text: '4 VMs on an isolated VirtualBox Host-Only network: attacker, two victims and an IDS sensor.' },
    { title: 'Run the attacks', text: 'Nmap port scans, Metasploit SSH brute force against both victims, the vsftpd 2.3.4 backdoor, SQLi/XSS on DVWA.' },
    { title: 'Capture traffic', text: 'About 12 MB / 41,000+ packets captured with tcpdump in promiscuous mode.' },
    { title: 'Engineer features', text: 'Scapy groups packets into flows with 6 features per connection, including a custom direction feature.' },
    { title: 'Train the model', text: 'Random Forest with class_weight=\'balanced\' on 4,042 connections across 5 classes, stratified 70/30 split.' },
    { title: 'Detect live', text: 'The model runs in real time; a Flask dashboard shows color-coded alerts and running statistics.' },
  ],
  highlights: [
    { number: '01', title: 'Attack Lab', text: 'Isolated VirtualBox Host-Only network with an attacker, two victims and a sensor in promiscuous mode.' },
    { number: '02', title: 'Own Dataset', text: 'About 12 MB / 41,000+ packets captured with tcpdump instead of a downloaded dataset.' },
    { number: '03', title: 'Flow Features', text: 'Packet count, total bytes, destination port, duration, average packet size and direction.' },
    { number: '04', title: 'Random Forest', text: 'scikit-learn with class_weight=\'balanced\', 5 classes: normal, bruteforce, portscan, exploit, web.' },
    { number: '05', title: 'Evaluation', text: '~100% accuracy on a stratified test set (70/30 split) with a clean confusion matrix.' },
    { number: '06', title: 'Live Dashboard', text: 'Flask dashboard with color-coded alerts (victim, port, attack type, timestamp) and running statistics.' },
  ],
  challenges: [
    { title: 'No dataset, so build one', text: 'Rather than download a dataset, I built the 4-VM lab, ran each attack myself and captured 41,000+ packets with tcpdump.' },
    { title: 'From packets to behavior', text: 'Scapy groups raw packets into flows and extracts 6 features per connection, so the model learns behavior rather than signatures.' },
    { title: 'Thinking like an IDS', text: 'An IDS should focus on traffic reaching the target. The custom direction feature came from that reasoning, ranked in the top 3 by importance and measurably improved the model.' },
  ],
  stackGroups: [
    { label: 'Lab', items: ['VirtualBox', 'Kali Linux', 'Metasploitable 2', 'Ubuntu'] },
    { label: 'Attack tooling', items: ['Metasploit', 'Nmap', 'DVWA'] },
    { label: 'Capture & features', items: ['tcpdump', 'Scapy'] },
    { label: 'Machine learning', items: ['Python', 'scikit-learn', 'pandas'] },
    { label: 'Dashboard', items: ['Flask'] },
  ],
  callout: {
    label: 'Ethics',
    title: 'Offensive tools, defensive purpose.',
    points: [
      'Every attack ran in an isolated lab, on machines I own.',
      'Built for security training, with a defensive focus: detection, not offense.',
    ],
  },
};

const skillBridgeProject = {
  id: 'skillbridge',
  slug: 'skillbridge',
  route: '/projects/skillbridge',
  name: 'SkillBridge',
  category: 'Full-stack / E-learning / AI',
  status: 'Completed',
  statusTone: 'completed',
  description: 'Full-Stack E-Learning & Training Platform connecting learners and training centers in Tunisia.',
  overview: 'A Full-Stack platform that connects learners with training centers through a centralized digital learning and training ecosystem.',
  liveUrl: 'https://kaleidoscopic-parfait-dbaf5a.netlify.app/',
  image: {
    src: `${process.env.PUBLIC_URL}/projects/skillbridge-1440.webp`,
    srcSet: `${process.env.PUBLIC_URL}/projects/skillbridge-720.webp 720w, ${process.env.PUBLIC_URL}/projects/skillbridge-1440.webp 1440w`,
    width: 1440,
    height: 751,
    alt: 'Screenshot of the SkillBridge home page',
  },
  technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Supabase', 'n8n'],
  featuredTechnologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO', 'Supabase', 'n8n'],
  meta: ['AI // N8N + AI AGENT', 'STORAGE // SUPABASE', 'REGION // TUNISIA'],
  metrics: [
    { value: '3', label: 'User roles: learner, training center, admin' },
    { value: 'JWT', label: 'Authentication with role-based access' },
    { value: 'Live', label: 'Socket.IO messaging and notifications' },
    { value: 'n8n', label: 'AI-assisted support workflows' },
  ],
  problem: {
    title: 'Fragmented Training Ecosystem',
    text: 'Training opportunities are distributed across different platforms and communication channels, making it difficult for learners to discover suitable programs and for training centers to manage their activities.',
  },
  solution: {
    title: 'Unified Digital Platform',
    text: 'SkillBridge brings learners, training centers and administrators into a single platform with dedicated spaces, secure authentication, training management, reservations, communication, progress tracking and administrative supervision.',
  },
  pipeline: [
    { title: 'Users', text: 'Learner, Training Center and Admin environments.' },
    { title: 'React frontend', text: 'React Router and Tailwind CSS with role-aware protected routes.' },
    { title: 'REST + Socket.IO', text: 'REST API for operations, Socket.IO for real-time events.' },
    { title: 'Node.js + Express', text: 'Authentication, reservations, notifications, messaging and certificates.' },
    { title: 'MongoDB', text: 'Users, programs, reservations, attendance, messages and certificates.' },
    { title: 'Services', text: 'Supabase Storage, Nodemailer and n8n workflows with an AI agent.' },
  ],
  challenges: [
    { title: 'Three roles, one platform', text: 'JWT authentication, role-based access control and protected routes keep each role inside its own environment.' },
    { title: 'Real-time without refresh', text: 'Socket.IO powers messaging and notifications without relying on page refreshes.' },
    { title: 'Private file storage', text: 'A private Supabase Storage bucket controls access to documents and certificates.' },
  ],
  stackGroups: [
    { label: 'Frontend', items: ['React.js', 'React Router', 'Tailwind CSS'] },
    { label: 'Backend', items: ['Node.js', 'Express.js', 'REST API'] },
    { label: 'Database', items: ['MongoDB'] },
    { label: 'Authentication & Security', items: ['JWT', 'Role-Based Access Control', 'Protected Routes'] },
    { label: 'Real-Time', items: ['Socket.IO'] },
    { label: 'Storage', items: ['Supabase Storage', 'Private Buckets', 'Secure File Handling'] },
    { label: 'Communication', items: ['Nodemailer'] },
    { label: 'AI & Automation', items: ['n8n', 'Webhooks', 'API Integrations', 'AI Agent'] },
    { label: 'Deployment', items: ['Netlify', 'Render'] },
    { label: 'Version Control', items: ['Git', 'GitHub'] },
  ],
  engineeringSkills: ['Frontend Development', 'React Architecture', 'Responsive UI/UX', 'REST API Development', 'Backend Development', 'Database Design', 'Authentication', 'Authorization', 'Role-Based Access Control', 'Real-Time Web Applications', 'WebSocket Communication', 'File Storage', 'PDF Generation', 'API Integration', 'Email Services', 'AI Automation', 'Webhooks', 'Deployment', 'Git / GitHub', 'Full-Stack Architecture'],
  securityPoints: ['JWT-based authentication', 'Protected routes', 'Role-Based Access Control', 'Learner / Training Center / Admin authorization', 'Password recovery', 'Secure file access', 'Private Supabase Storage bucket', 'Backend API protection'],
  backendResponsibilities: ['Authentication', 'Authorization', 'Users', 'Training centers', 'Formations', 'Reservations', 'Notifications', 'Messaging', 'Certificates', 'API communication'],
  deployment: [{ label: 'Frontend', value: 'Netlify' }, { label: 'Backend', value: 'Render' }, { label: 'Version Control', value: 'Git + GitHub' }],
  features: [
    'Multi-role platform',
    'Real-time messaging',
    'Secure authentication',
    'Training management',
    'AI-assisted support',
    'PDF certificates',
  ],
  highlights: [
    { number: '01', title: 'Multi-Role Architecture', text: 'Learner, Training Center and Administrator environments with role-based access control.' },
    { number: '02', title: 'Real-Time Communication', text: 'Real-time messaging and notifications using Socket.IO.' },
    { number: '03', title: 'Secure Authentication', text: 'JWT-based authentication and protected role-specific routes.' },
    { number: '04', title: 'Training Management', text: 'Training discovery, filtering, reservations, sessions, attendance and progress tracking.' },
    { number: '05', title: 'Certification', text: 'PDF certificate generation and certification management.' },
    { number: '06', title: 'Secure File Storage', text: 'Private Supabase Storage for persistent platform files and attachments.' },
    { number: '07', title: 'AI & Automation', text: 'n8n-based AI workflow integrated for intelligent user assistance and selected automation.' },
  ],
};

export const projects = [sentinelProject, secuLensProject, nidsProject, skillBridgeProject];

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);

export const getAdjacentProjects = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
};

export default skillBridgeProject;
