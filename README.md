# kittoyeah.github.io

Personal portfolio site for Chris Kittichod, a software engineer based in
Hobart, Tasmania, with a Business Analyst and Product Owner background.
Live at https://kittoyeah.github.io/.

The site presents selected projects and case studies, career background,
writing, and a plain-text resume. It also ships `llms.txt` and `resume.txt`
as machine-readable summaries.

## Stack

- React 18 with JSX components, bundled by Vite
- Fuse.js for site search
- A custom Node build script that also generates crawlable HTML entry points
  for each route
- Design tokens generated into `tokens.css` from `brand.config.mjs` (`npm run brand`), with a local `brand-canvas.html` to review colours (light is the default theme, dark is optional via the nav toggle); the design system is documented in `design.md`
- GitHub Pages, deployed through GitHub Actions

## Running the site

Requires Node.js 22 (the version used by the deploy workflow).

```
npm install
npm run build
```

The build writes the finished site to `_site/`. There is no separate dev
server script; serve `_site/` with any static file server to preview it.

## Editing content

Site content lives in `portfolio-data.js`: projects, case studies, career
history and other copy. Edit that file and rebuild. Layout and behaviour are
in the `portfolio-*.jsx` files. Keep `resume.txt` and `llms.txt` in step with
content changes, as they are copied into the build as-is.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which installs locked
dependencies (`npm ci`), runs `npm run build`, and publishes `_site/` to
GitHub Pages. The workflow can also be started manually.

## Folder map

| Path | Purpose |
| --- | --- |
| `portfolio-data.js` | Content and data for all pages |
| `portfolio-app.jsx` | App shell and routing |
| `portfolio-home.jsx`, `portfolio-about.jsx`, `portfolio-works.jsx` | Page components |
| `portfolio-components.jsx` | Shared components (header, footer, search) |
| `tokens.css` | Design tokens and styles |
| `design.md` | Design system notes |
| `index.html` | HTML template for all routes |
| `scripts/` | `build-site.mjs` (build) and `gen-techstack.mjs` |
| `assets/` | Images, diagrams, video and the PDF resume |
| `llms.txt`, `resume.txt` | Machine-readable guide and plain-text resume |
| `.github/workflows/` | GitHub Pages deploy workflow |
