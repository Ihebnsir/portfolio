// Personal details shown across the site. Edit here, not in the components.
export const cvOptions = [
  {
    label: 'English',
    language: 'en',
    url: `${process.env.PUBLIC_URL}/documents/Iheb-Ncir-CV-EN.pdf`,
  },
  {
    label: 'Français',
    language: 'fr',
    url: `${process.env.PUBLIC_URL}/documents/Iheb-Ncir-CV-FR.pdf`,
  },
];

export const profile = {
  name: 'Iheb Ncir',
  role: 'Telecommunications engineering student and full-stack developer',
  school: 'Second year at ENET\'Com',
  status: 'Open to engineering internships',
  location: 'Sfax, Tunisia',
  email: 'ncir.iheb.eng@gmail.com',
  social: {
    github: 'https://github.com/Ihebnsir',
    linkedin: 'https://www.linkedin.com/in/iheb-nsir-7a275227',
  },
  portrait: {
    src: `${process.env.PUBLIC_URL}/portrait-440.webp`,
    srcSet: `${process.env.PUBLIC_URL}/portrait-440.webp 440w, ${process.env.PUBLIC_URL}/portrait-880.webp 880w`,
    width: 440,
    height: 550,
    alt: 'Portrait of Iheb Ncir',
  },
};

export const education = [
  {
    id: 'enetcom',
    when: 'Current',
    title: 'Telecommunications engineering, 2nd year',
    organization: 'ENET\'Com, École Nationale d\'Electronique et des Télécommunications de Sfax',
  },
];

export const navItems = [
  { label: 'Projects', section: 'projects' },
  { label: 'Experience', section: 'experience' },
  { label: 'Skills', section: 'skills' },
  { label: 'Certifications', section: 'certifications' },
  { label: 'Contact', section: 'contact' },
];

export const getEmailHref = () => `mailto:${profile.email}`;
