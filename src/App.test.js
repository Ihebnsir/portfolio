import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { cvOptions, getEmailHref, profile } from './data/profile';

beforeEach(() => {
  window.history.pushState({}, '', '/');
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test('first screen says who, what and how to reach him', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /iheb ncir/i })).toBeInTheDocument();
  expect(screen.getByText('Open to engineering internships')).toBeInTheDocument();

  const cvButtons = screen.getAllByRole('button', { name: 'Download CV' });
  expect(cvButtons).toHaveLength(3);
  cvButtons.forEach((button) => {
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();

  expect(screen.getByRole('link', { name: /email me/i }))
    .toHaveAttribute('href', getEmailHref());
});

test('contact email is an accessible icon link without displaying the address', () => {
  render(<App />);
  const contact = document.getElementById('contact');
  const emailLink = screen.getByRole('link', { name: 'Send me an email' });

  expect(profile.email).toBe('ncir.iheb.eng@gmail.com');
  expect(emailLink).toHaveAttribute('href', getEmailHref());
  expect(emailLink).toHaveClass('icon-link');
  expect(contact).toHaveTextContent('Email');
  expect(screen.queryByText(profile.email)).not.toBeInTheDocument();
});

test('Person JSON-LD uses the profile email and location', () => {
  render(<App />);
  const structuredData = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);

  expect(structuredData.email).toBe('mailto:ncir.iheb.eng@gmail.com');
  expect(structuredData.address.addressLocality).toBe('Sfax');
  expect(structuredData).not.toHaveProperty('telephone');
  expect(structuredData.subjectOf).toEqual(cvOptions.map(({ label, language, url }) => ({
    '@type': 'DigitalDocument',
    name: `Curriculum Vitae (${label})`,
    inLanguage: language,
    url: new URL(url, 'https://ihebncir.tech/').href,
  })));
});

test('CV language menu opens, navigates its options, and closes with Escape', () => {
  render(<App />);
  const hero = document.querySelector('.intro');
  const button = within(hero).getByRole('button', { name: 'Download CV' });

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  const menu = screen.getByRole('menu', { name: 'Choose a CV language' });
  expect(menu.parentElement).toBe(document.body);
  const options = within(menu).getAllByRole('menuitem');

  expect(options).toHaveLength(2);
  expect(options[0]).toHaveAccessibleName(/english cv pdf, opens in a new tab/i);
  expect(options[0]).toHaveAttribute('href', cvOptions[0].url);
  expect(options[0]).toHaveAttribute('target', '_blank');
  expect(options[0]).toHaveAttribute('rel', 'noopener noreferrer');
  expect(options[1]).toHaveAccessibleName(/français cv pdf, opens in a new tab/i);
  expect(options[1]).toHaveAttribute('href', cvOptions[1].url);

  fireEvent.keyDown(options[0], { key: 'ArrowDown' });
  expect(options[1]).toHaveFocus();
  fireEvent.keyDown(options[1], { key: 'ArrowUp' });
  expect(options[0]).toHaveFocus();
  fireEvent.keyDown(options[0], { key: 'Escape' });

  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
});

test('CV language menu closes on outside click and after selecting an option', () => {
  render(<App />);
  const contact = document.getElementById('contact');
  const button = within(contact).getByRole('button', { name: 'Download CV' });

  fireEvent.click(button);
  fireEvent.pointerDown(document.body);
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();

  fireEvent.click(button);
  fireEvent.click(screen.getByRole('menuitem', { name: /français/i }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
});

test('CV language menu closes on scroll and resize', () => {
  render(<App />);
  const button = screen.getAllByRole('button', { name: 'Download CV' })[1];

  fireEvent.click(button);
  expect(screen.getByRole('menu')).toBeInTheDocument();
  fireEvent.scroll(window);
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  expect(button).toHaveFocus();

  fireEvent.click(button);
  fireEvent.resize(window);
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  expect(button).toHaveFocus();
});

test('lists every project with a case study and its live demo', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'SecuLens' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'SkillBridge' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /network intrusion detection/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Read the NIDS case study' })).toHaveAttribute('href', '/projects/nids');
  expect(screen.getByRole('link', { name: /skillbridge live demo/i }))
    .toHaveAttribute('href', 'https://kaleidoscopic-parfait-dbaf5a.netlify.app/');
  expect(screen.queryByText(/in progress/i)).not.toBeInTheDocument();
});

test('Sentinel is the first project, with download and source links', () => {
  render(<App />);
  const firstProject = document.querySelector('#projects .work-item');
  expect(firstProject).toHaveTextContent('Sentinel');
  expect(screen.getByRole('link', { name: 'Read the Sentinel case study' })).toHaveAttribute('href', '/projects/sentinel');
  expect(screen.getByRole('link', { name: /download sentinel for android \(opens in a new tab\)/i }))
    .toHaveAttribute('href', 'https://github.com/Ihebnsir/sentinel/releases/latest');
  expect(screen.getByRole('link', { name: /sentinel source code on github \(opens in a new tab\)/i }))
    .toHaveAttribute('href', 'https://github.com/Ihebnsir/sentinel');
  expect(screen.queryByText(/play store/i)).not.toBeInTheDocument();
});

test('Sentinel case study shows its screenshots and links', async () => {
  window.history.pushState({}, '', '/projects/sentinel');
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1, name: 'Sentinel' })).toBeInTheDocument();
  const gallery = screen.getByRole('heading', { level: 2, name: 'On the phone.' }).closest('section');
  const shots = gallery.querySelectorAll('img');
  expect(shots).toHaveLength(4);
  shots.forEach((img) => {
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img.getAttribute('alt')).toMatch(/\S{20,}|.{40,}/);
  });
  expect(screen.getByText(/not used by the current version of the app/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /source code and audit report on github/i }))
    .toHaveAttribute('href', 'https://github.com/Ihebnsir/sentinel');
  expect(screen.getByRole('navigation', { name: /more projects/i })).toHaveTextContent('SkillBridge');
});

test('Bee Coders internship comes first and links to the SkillBridge case study', () => {
  render(<App />);
  const rows = document.querySelectorAll('#experience .timeline-row');
  expect(rows[0]).toHaveTextContent('Full-Stack Developer Intern');
  expect(rows[0]).toHaveTextContent('Internship at Bee Coders, Tunis, Tunisia');
  expect(rows[0]).toHaveTextContent('July – August 2026');
  expect(rows[0]).toHaveTextContent(/full stack js \(node & react\) training and coaching program by 9antra/i);
  expect(rows[1]).toHaveTextContent('Tunisie Télécom');
  expect(screen.getByRole('link', { name: 'See the SkillBridge project' })).toHaveAttribute('href', '/projects/skillbridge');
  expect(rows[0].querySelector('a[href$=".pdf"]')).toBeNull();
});

test('SkillBridge case study says it was built at Bee Coders', async () => {
  window.history.pushState({}, '', '/projects/skillbridge');
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1, name: 'SkillBridge' })).toBeInTheDocument();
  expect(screen.getByText(/built during my internship at/i)).toHaveTextContent(
    'Built during my internship at Bee Coders as a Full-Stack Developer Intern (July – August 2026).',
  );
  expect(screen.getByRole('link', { name: 'Bee Coders' })).toHaveAttribute('href', '/#experience');
});

test.each([
  ['/projects/seculens', 'SecuLens', 'Back to projects'],
  ['/projects/nids', 'ML-Based Network Intrusion Detection System', 'Back to projects'],
  ['/experience/tunisie-telecom', 'Telecommunications Engineering Internship', 'Back to experience'],
])('detail page %s has one h1, a back link and section headings', async (path, title, back) => {
  window.history.pushState({}, '', path);
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getAllByRole('link', { name: back })[0]).toHaveAttribute('href', back === 'Back to projects' ? '/#projects' : '/#experience');
  expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(3);
});

test('Tunisie Télécom page keeps its report link', async () => {
  window.history.pushState({}, '', '/experience/tunisie-telecom');
  render(<App />);
  const reportLinks = await screen.findAllByRole('link', { name: /view the full internship report \(pdf, opens in a new tab\)/i });
  reportLinks.forEach((link) => expect(link).toHaveAttribute('href', '/documents/tunisie-telecom-internship-report.pdf'));
});

test('navigation links to each home section', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: /main/i });
  ['Projects', 'Experience', 'Skills', 'Certifications', 'Contact'].forEach((label) => {
    expect(nav.querySelector(`a[href="/#${label.toLowerCase()}"]`)).toHaveTextContent(label);
  });
});

test('shows no phone number and hides certificate credential IDs', () => {
  const { container } = render(<App />);
  expect(container.querySelector('a[href^="tel:"]')).toBeNull();
  expect(screen.queryByText(/\+216/)).not.toBeInTheDocument();
  expect(screen.queryByText(/ID:\s*[0-9a-f-]{8,}/i)).not.toBeInTheDocument();
  const certLinks = screen.getAllByRole('link', { name: /view the .* certificate/i });
  expect(certLinks).toHaveLength(7);
  expect(certLinks[0]).toHaveAccessibleName(/endpoint security/i);
  expect(certLinks[0]).toHaveAttribute('href', '/certificates/endpoint-security.pdf');
  expect(screen.getByRole('link', { name: /view the ccna: présentation des réseaux certificate/i }))
    .toHaveAttribute('href', '/certificates/ccna-introduction-to-networks.pdf');
});

test('starts dark; the toggle switches to light and remembers it', () => {
  render(<App />);
  expect(document.documentElement.dataset.theme).toBeUndefined();
  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement.dataset.theme).toBe('light');
  expect(window.localStorage.getItem('theme')).toBe('light');

  fireEvent.click(screen.getByRole('button', { name: /switch to dark theme/i }));
  expect(document.documentElement.dataset.theme).toBeUndefined();
  expect(window.localStorage.getItem('theme')).toBeNull();
});

test('mobile menu keeps focus inside and closes with Escape', () => {
  render(<App />);
  const menuButton = screen.getByRole('button', { name: /open menu/i });
  fireEvent.click(menuButton);
  expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  expect(document.getElementById('main').inert).toBe(true);

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false');
  expect(document.getElementById('main').inert).toBe(false);
  expect(menuButton).toHaveFocus();
});
