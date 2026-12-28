# Iheb Ncir — Portfolio

Personal portfolio of Iheb Ncir, telecommunications engineering student at ENET'Com Sfax
and full-stack developer. Live at [ihebncir.tech](https://ihebncir.tech/).

Built with React (Create React App) and React Router. Dark by default with a light theme,
self-hosted Instrument Sans, lazy-loaded detail pages, no UI framework.

## Run it

```bash
npm install
npm start                    # http://localhost:3000
npm test -- --watchAll=false
CI=true npm run build        # production build; must finish without warnings
```

Pushing to `main` deploys with the GitHub Actions workflow in `.github/workflows/`.

## Content

Projects, experiences, certificates, skills and personal details live in `src/data/`.
See [ADDING-CONTENT.md](ADDING-CONTENT.md) for how to add a project or a certificate.

Choose English or Français from the **Download CV** menu in the header, hero or contact
section. The PDFs live in `public/documents/` as `Iheb-Ncir-CV-EN.pdf` and
`Iheb-Ncir-CV-FR.pdf`.
