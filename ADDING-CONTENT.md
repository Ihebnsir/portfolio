# Adding content

All content lives in `src/data/`. You never need to touch the components to add a
project, a certificate or an experience. After any change, run:

```bash
npm start                    # preview at http://localhost:3000
npm test -- --watchAll=false # the tests count certificates; see "Tests" below
CI=true npm run build        # must finish with no warnings before you deploy
```

Watch out on Windows: file names keep their real extension. A file that Explorer shows as
`my-file.pdf` may really be `my-file.pdf.pdf`. Turn on *View > File name extensions* before
copying files into `public/`.

---

## Add a certificate

1. Copy the PDF into `public/certificates/`. Use a short name without spaces,
   for example `cisco-network-security.pdf`.
2. Open `src/data/certifications.js` and add an entry **at the top of the list**
   (newest first):

   ```js
   {
     id: 'cisco-network-security',          // unique, lowercase, no spaces
     title: 'Network Security',
     issuer: 'Cisco Networking Academy',
     date: '15 Jan 2027',                   // as printed on the certificate; leave out if none
     category: 'Cybersecurity',             // shown as a small label
     description: null,
     skills: [],
     fileName: 'cisco-network-security.pdf', // exactly the file name from step 1
   },
   ```

3. Update the test: in `src/App.test.js`, the line `expect(certLinks).toHaveLength(6)`
   counts certificates. Change 6 to the new total, and if the new one is first, update the
   `introduction to cybersecurity` check below it to the new title and file name.

The "View certificate" link opens the PDF in a new tab. Credential IDs are never shown.

---

## Add a project

A project appears as a card on the home page and gets its own case-study page at
`/projects/<slug>`.

### 1. Screenshot (optional, recommended)

Take a screenshot of the project (about 1920 px wide) and make two WebP files from it,
720 px and 1440 px wide, at about 80% quality. [Squoosh](https://squoosh.app) does this in
the browser. Save them as:

```
public/projects/<slug>-720.webp
public/projects/<slug>-1440.webp
```

Without a screenshot the card shows no picture, which still works.

**Mobile app (portrait phone screenshots).** Put the screenshots in their own folder,
numbered in display order, and export each one at 360 px and 720 px wide, about 80% quality:

```
public/projects/<slug>/1-home-360.webp
public/projects/<slug>/1-home-720.webp
public/projects/<slug>/2-…
```

Then delete the original PNG/JPG files so they are not deployed. In the data, build each
entry with the `phoneShot(folder, name, height720, alt, caption)` helper at the top of
`src/data/projects.js` (`height720` is the real height of the 720 px file), list them in
`gallery`, and use the first one as `image` with `device: 'phone'`. The card and the page
hero then show it in a phone frame instead of a landscape box (see `sentinelProject`).

### 2. Data

Open `src/data/projects.js`, copy the `secuLensProject` object as a starting point, rename
it, and fill in your own facts. Then add it to the list at the bottom:

```js
export const projects = [sentinelProject, secuLensProject, nidsProject, skillBridgeProject, myNewProject];
```

The order of that list is the order on the page.

**Fields the home page card uses**

| Field | Example | Notes |
| --- | --- | --- |
| `slug` | `'packet-sniffer'` | lowercase, used in the URL |
| `route` | `'/projects/packet-sniffer'` | always `/projects/` + slug |
| `name` | `'Packet Sniffer'` | card and page title |
| `shortName` | `'Sniffer'` | optional, for long names |
| `status` | `'Live'`, `'Completed'`, `'Lab project'` | shown as a small label |
| `statusTone` | `'live'`, `'completed'`, `'lab'` | `'live'` adds the blue dot |
| `description` | one sentence | summary under the title |
| `features` | list of short strings | the first 3 are shown on the card |
| `featuredTechnologies` | `['Python', 'Scapy']` | shown as tags |
| `liveUrl` | `'https://…'` | optional; adds "Open live demo" |
| `downloadUrl` | `'https://…/releases/latest'` | optional; adds "Download" (card, hero, links box) |
| `sourceUrl` | `'https://github.com/…'` | optional; adds "Source code" (card, hero, links box) |
| `image` | see below | optional screenshot |

```js
image: {
  src: `${process.env.PUBLIC_URL}/projects/packet-sniffer-1440.webp`,
  srcSet: `${process.env.PUBLIC_URL}/projects/packet-sniffer-720.webp 720w, ${process.env.PUBLIC_URL}/projects/packet-sniffer-1440.webp 1440w`,
  width: 1440,
  height: 740,   // the real height of your 1440 px file
  alt: 'Screenshot of the Packet Sniffer dashboard',
},
```

**Fields the case-study page uses** (all required unless marked optional)

| Field | What it is |
| --- | --- |
| `category` | short line under the title, e.g. `'NETWORKS / PYTHON'` |
| `intro` | list of 1–2 paragraphs |
| `metrics` | list of `{ value, label }`, 3–4 key facts |
| `problem`, `solution` | optional: each `{ title, text }` |
| `pipeline` | optional: list of `{ title, text }` steps |
| `highlights` | list of `{ number, title, text }` |
| `challenges` | list of `{ title, text }` |
| `stackGroups` | list of `{ label, items: [...] }` |
| `lab` | optional: list of `{ role, name, tone, text }` machines |
| `callout` | optional: `{ label, title, points: [...] }` closing box |
| `gallery` | optional: list of phone screenshots from `phoneShot(...)`, shown as phone frames |
| `security` | optional: list of `{ title, text }` cards ("Security and quality") |
| `sideWork` | optional: `{ note, items: [{ title, text }] }` for work not in the shipped product |
| `links` | optional: `{ title, text }` closing box with the Download / Source code buttons |

Only write facts that are true. The page shows exactly what you put in the data.

---

## Add an experience

Open `src/data/experiences.js`. Create a new object next to `tunisieTelecomExperience` with
at least these fields, and add it **at the start** of the `experiences` list (newest first):

```js
const myInternship = {
  id: 'company-2027',
  type: 'Internship',
  title: 'Network Engineering Internship',
  organization: 'Company name',
  location: 'Sfax, Tunisia',
  date: 'July 2027',
  category: 'Networking • Routing • Security',   // shown as tags, separated by •
  description: 'Two or three sentences about what you did.',
};

export const experiences = [myInternship, beeCodersExperience, tunisieTelecomExperience];
```

Leave out `route`: the "Read internship details" link only appears for experiences that
have their own detail page (currently only Tunisie Télécom).

Two optional fields (see `beeCodersExperience`):

| Field | Example | Notes |
| --- | --- | --- |
| `training` | `'During the internship I also completed …'` | one short sentence, shown under the description |
| `relatedProject` | `{ route: '/projects/skillbridge', label: 'See the SkillBridge project' }` | adds a link to a project case study instead of a detail page |

---

## Other things you can edit

| What | Where |
| --- | --- |
| Name, role, status line, location, email, GitHub, LinkedIn | `src/data/profile.js` |
| Education | `education` in `src/data/profile.js` |
| Skills | `src/data/skills.js`: add a string to a group's `items` |
| CVs | replace `public/documents/Iheb-Ncir-CV-EN.pdf` and `public/documents/Iheb-Ncir-CV-FR.pdf`; choices are listed in `cvOptions` in `src/data/profile.js` |
| Hero photo | `public/portrait-440.webp` and `public/portrait-880.webp` (4:5 ratio) |
| Page title, description, sharing preview | `public/index.html` |
