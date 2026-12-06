import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join(ROOT, '_site');
const TEMP = path.join(ROOT, '.build');
const SITE_URL = 'https://kittoyeah.github.io';
const LAST_MODIFIED = '2026-08-15';
const SOCIAL_IMAGE = `${SITE_URL}/assets/og-portfolio.jpg`;

const sourceFiles = [
  'index.html',
  'google859fbd4b5c9041b1.html',
  'llms.txt',
  'resume.txt',
  'tokens.css',
  'profile.jpg',
];

const appFiles = [
  'portfolio-data.js',
  'portfolio-components.jsx',
  'portfolio-home.jsx',
  'portfolio-about.jsx',
  'portfolio-services.jsx',
  'portfolio-works.jsx',
  'portfolio-app.jsx',
];

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const canonicalUrl = (routePath) => (
  `${SITE_URL}${routePath === '/' ? '/' : `${routePath.replace(/\/+$/, '')}/`}`
);

const absoluteAssetUrl = (assetPath) => (
  /^https?:\/\//.test(assetPath) ? assetPath : `${SITE_URL}/${assetPath.replace(/^\/+/, '')}`
);

const safeJson = (value) => JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');

function replaceSeoTag(html, key, replacement) {
  const pattern = new RegExp(`<[^>]+data-seo="${key}"[^>]*>`, 'i');
  return html.replace(pattern, replacement);
}

function renderRouteHtml(template, route) {
  const url = canonicalUrl(route.path);
  let html = template.replace(
    /<title data-seo="title">[\s\S]*?<\/title>/i,
    `<title data-seo="title">${escapeHtml(route.title)}</title>`,
  );
  html = replaceSeoTag(html, 'description', `<meta data-seo="description" name="description" content="${escapeHtml(route.description)}" />`);
  html = replaceSeoTag(html, 'robots', `<meta data-seo="robots" name="robots" content="${escapeHtml(route.robots)}" />`);
  html = replaceSeoTag(html, 'canonical', `<link data-seo="canonical" rel="canonical" href="${url}" />`);
  html = replaceSeoTag(html, 'og:type', `<meta data-seo="og:type" property="og:type" content="${route.type}" />`);
  html = replaceSeoTag(html, 'og:title', `<meta data-seo="og:title" property="og:title" content="${escapeHtml(route.title)}" />`);
  html = replaceSeoTag(html, 'og:description', `<meta data-seo="og:description" property="og:description" content="${escapeHtml(route.description)}" />`);
  html = replaceSeoTag(html, 'og:url', `<meta data-seo="og:url" property="og:url" content="${url}" />`);
  html = replaceSeoTag(html, 'twitter:title', `<meta data-seo="twitter:title" name="twitter:title" content="${escapeHtml(route.title)}" />`);
  html = replaceSeoTag(html, 'twitter:description', `<meta data-seo="twitter:description" name="twitter:description" content="${escapeHtml(route.description)}" />`);
  html = html.replace(
    /<script id="page-schema" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="page-schema" type="application/ld+json">\n${safeJson(route.entity)}\n  </script>`,
  );
  if (route.ssrHtml) {
    html = html.replace(
      /<div id="root">\s*<\/div>/i,
      `<div id="root">${route.ssrHtml}</div>`,
    );
  }
  return html;
}

function projectEntity(project, routePath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.desc,
    url: canonicalUrl(routePath),
    image: absoluteAssetUrl(project.image),
    creator: { '@id': `${SITE_URL}/#person` },
  };
}

function noteEntity(note, routePath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: note.title,
    description: note.desc,
    url: canonicalUrl(routePath),
    image: absoluteAssetUrl(note.image),
    author: { '@id': `${SITE_URL}/#person` },
    isPartOf: {
      '@type': 'CreativeWork',
      name: 'SabaiHub',
      url: `${SITE_URL}/works/sabaihub/`,
    },
  };
}

async function loadPortfolioData() {
  const source = await readFile(path.join(ROOT, 'portfolio-data.js'), 'utf8');
  const context = vm.createContext({ window: {} });
  vm.runInContext(source, context);
  return {
    projects: context.window.PROJECTS || [],
    buildNotes: context.window.BUILD_NOTES || [],
  };
}

async function copySourceFiles() {
  for (const file of sourceFiles) {
    await cp(path.join(ROOT, file), path.join(OUTPUT, file), { recursive: true });
  }
  await cp(path.join(ROOT, 'assets'), path.join(OUTPUT, 'assets'), { recursive: true });
}

async function buildApplicationBundle() {
  await mkdir(TEMP, { recursive: true });
  const sources = await Promise.all(
    appFiles.map(file => readFile(path.join(ROOT, file), 'utf8')),
  );
  const entryPath = path.join(TEMP, 'portfolio-entry.jsx');
  const entry = [
    "import React from 'react';",
    "import { createRoot } from 'react-dom/client';",
    "import Fuse from 'fuse.js';",
    'const ReactDOM = { createRoot };',
    ...sources,
  ].join('\n\n');

  await writeFile(entryPath, entry);
  await viteBuild({
    configFile: false,
    root: ROOT,
    publicDir: false,
    logLevel: 'warn',
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      outDir: OUTPUT,
      emptyOutDir: false,
      minify: 'oxc',
      sourcemap: false,
      lib: {
        entry: entryPath,
        formats: ['iife'],
        name: 'PortfolioApp',
        fileName: () => 'assets/portfolio.js',
      },
    },
  });
}

// Build a server-side renderer from the same app source, so every route is
// prerendered to static HTML. The client still mounts with createRoot (replace,
// not hydrate), so there is no hydration-mismatch risk — the prerender exists
// purely so crawlers and AI agents (which do not run JS) read real content.
async function buildPrerenderer() {
  await mkdir(TEMP, { recursive: true });
  const sources = await Promise.all(
    appFiles.map(file => readFile(path.join(ROOT, file), 'utf8')),
  );
  // Drop the client-only mount call; SSR exports a render function instead.
  const appBody = sources
    .join('\n\n')
    .replace(/ReactDOM\.createRoot\([\s\S]*?\.render\(\s*<Root\s*\/>\s*\);?/, '');

  const prelude = [
    "import React from 'react';",
    "import { renderToStaticMarkup } from 'react-dom/server';",
    "import Fuse from 'fuse.js';",
    '',
    'const noop = () => {};',
    'const matchMediaStub = () => ({ matches: true, media: "", onchange: null, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop, dispatchEvent: () => false });',
    'class IntersectionObserverStub { constructor() {} observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }',
    'const documentStub = {',
    '  documentElement: { setAttribute: noop, getAttribute: () => "light", style: {} },',
    '  body: { style: {} },',
    '  getElementById: () => null,',
    '  querySelector: () => null,',
    '  querySelectorAll: () => [],',
    '  addEventListener: noop,',
    '  removeEventListener: noop,',
    '  createElement: () => ({ style: {} }),',
    '};',
    'const window = (globalThis.window = globalThis.window || {});',
    'Object.assign(window, {',
    '  matchMedia: matchMediaStub,',
    '  history: { replaceState: noop, pushState: noop },',
    '  location: { pathname: "/", search: "", hash: "" },',
    '  scrollTo: noop, pageYOffset: 0,',
    '  addEventListener: noop, removeEventListener: noop, dispatchEvent: () => false,',
    '  setTimeout: () => 0, clearTimeout: noop,',
    '});',
    'const document = (globalThis.document = documentStub);',
    'globalThis.IntersectionObserver = IntersectionObserverStub;',
    '',
  ].join('\n');

  const exporter = [
    '',
    'export function renderRoute(routePath) {',
    '  window.location = { pathname: routePath, search: "", hash: "" };',
    '  return renderToStaticMarkup(React.createElement(Root));',
    '}',
    '',
  ].join('\n');

  const entryPath = path.join(TEMP, 'ssr-entry.jsx');
  await writeFile(entryPath, `${prelude}\n${appBody}\n${exporter}`);

  const outDir = path.join(TEMP, 'ssr');
  await viteBuild({
    configFile: false,
    root: ROOT,
    publicDir: false,
    logLevel: 'warn',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      ssr: entryPath,
      outDir,
      emptyOutDir: false,
      minify: false,
      sourcemap: false,
      rollupOptions: { output: { entryFileNames: 'ssr-entry.mjs' } },
    },
  });

  const mod = await import(pathToFileURL(path.join(outDir, 'ssr-entry.mjs')).href);
  return mod.renderRoute;
}

async function writeRoute(template, route) {
  const outputPath = route.path === '/'
    ? path.join(OUTPUT, 'index.html')
    : path.join(OUTPUT, route.path.slice(1), 'index.html');
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, renderRouteHtml(template, route));
}

async function writeDiscoveryFiles(indexableRoutes) {
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexableRoutes.map(route => [
      '  <url>',
      `    <loc>${canonicalUrl(route.path)}</loc>`,
      `    <lastmod>${LAST_MODIFIED}</lastmod>`,
      '  </url>',
    ].join('\n')),
    '</urlset>',
    '',
  ].join('\n');

  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');

  const notFound = `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Not Found | Chris Kittichod</title>
  <script>
    var requestedRoute = window.location.pathname + window.location.search + window.location.hash;
    window.location.replace('/?route=' + encodeURIComponent(requestedRoute));
  </script>
</head>
<body>
  <p>Redirecting to the portfolio...</p>
</body>
</html>
`;

  await writeFile(path.join(OUTPUT, 'sitemap.xml'), sitemap);
  await writeFile(path.join(OUTPUT, 'robots.txt'), robots);
  await writeFile(path.join(OUTPUT, '404.html'), notFound);
  await writeFile(path.join(OUTPUT, '.nojekyll'), '');
}

async function build() {
  await rm(OUTPUT, { recursive: true, force: true });
  await rm(TEMP, { recursive: true, force: true });
  await mkdir(OUTPUT, { recursive: true });
  await copySourceFiles();
  await buildApplicationBundle();

  const template = await readFile(path.join(ROOT, 'index.html'), 'utf8');
  const { projects, buildNotes } = await loadPortfolioData();
  const visibleProjects = projects.filter(project => !project.hidden);

  // NOTE: these title/description values duplicate pageSeo() in portfolio-app.jsx.
  // The build script cannot import that function (it lives in JSX and this script only
  // evaluates plain portfolio-data.js), and the values below OVERWRITE the template's
  // data-seo tags at prerender. Change one, change the other, or crawlers and link
  // previews will show different copy from the hydrated page.
  const routes = [
    {
      path: '/',
      title: 'Chris Kittichod | Software Engineer in Hobart, Tasmania',
      description: 'Hobart software engineer building web and mobile systems end to end. UTAS award winner for Amigos Translate, with a business analyst and product owner background.',
      type: 'website',
      robots: 'index, follow',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Chris Kittichod',
        url: `${SITE_URL}/`,
      },
    },
    {
      path: '/about',
      title: 'About Chris Kittichod | Product Engineer and Business Analyst',
      description: 'How Chris Kittichod works: discovery, stakeholder alignment, requirements, product scope, validation, and delivery alongside engineering teams.',
      type: 'profile',
      robots: 'index, follow',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: 'About Chris Kittichod',
        url: `${SITE_URL}/about/`,
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
    },
    {
      path: '/services',
      title: 'Services | Chris Kittichod, Product Engineer in Hobart',
      description: 'Chris Kittichod helps Tasmanian businesses plan and build software: discovery with Design Thinking, system planning, and web and mobile builds.',
      type: 'website',
      robots: 'index, follow',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Services by Chris Kittichod',
        url: `${SITE_URL}/services/`,
      },
    },
    {
      path: '/works',
      title: 'Selected Work | Chris Kittichod',
      description: 'Case studies covering business analysis, system design, full-stack delivery, and AI-assisted product development.',
      type: 'website',
      robots: 'index, follow',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Selected Work by Chris Kittichod',
        url: `${SITE_URL}/works/`,
        hasPart: visibleProjects.map(project => ({
          '@type': 'CreativeWork',
          name: project.title,
          url: `${SITE_URL}/works/${project.id}/`,
        })),
      },
    },
    ...visibleProjects.map(project => {
      const routePath = `/works/${project.id}`;
      return {
        path: routePath,
        title: `${project.title} Case Study | Chris Kittichod`,
        description: project.desc,
        type: 'website',
        robots: 'index, follow',
        entity: projectEntity(project, routePath),
      };
    }),
    {
      path: '/writing',
      title: 'Writing | Chris Kittichod',
      description: 'Long-form notes on the decisions, architecture, and delivery behind the software I build.',
      type: 'website',
      robots: 'index, follow',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Writing by Chris Kittichod',
        url: `${SITE_URL}/writing/`,
        hasPart: buildNotes.map(note => ({
          '@type': 'Article',
          name: note.title,
          url: `${SITE_URL}/writing/${note.id}/`,
        })),
      },
    },
    ...[...new Set(buildNotes.map(n => n.parentId).filter(Boolean))].map(projectId => {
      const parent = projects.find(p => p.id === projectId);
      const name = parent ? parent.title : projectId;
      const routePath = `/writing/${projectId}`;
      return {
        path: routePath,
        title: `${name} — Writing | Chris Kittichod`,
        description: projectId === 'ba-practice'
          ? 'BA method in practice: Design Thinking for discovery, story mapping to shape, and user stories with acceptance criteria to define what gets built.'
          : `Engineering write-ups from ${name}: architecture, decisions, and delivery.`,
        type: 'website',
        robots: 'index, follow',
        entity: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${name} writing by Chris Kittichod`,
          url: `${SITE_URL}${routePath}/`,
        },
      };
    }),
    ...buildNotes.map(note => {
      const routePath = `/writing/${note.id}`;
      const isComplete = Boolean(note.summary && note.overview);
      return {
        path: routePath,
        title: `${note.title} | Writing`,
        description: note.desc,
        type: 'article',
        robots: isComplete ? 'index, follow' : 'noindex, follow',
        entity: noteEntity(note, routePath),
      };
    }),
  ];

  const renderRoute = await buildPrerenderer();
  let prerendered = 0;
  for (const route of routes) {
    try {
      route.ssrHtml = renderRoute(route.path);
      prerendered += 1;
    } catch (error) {
      console.warn(`Prerender failed for ${route.path}: ${error.message}`);
    }
    await writeRoute(template, route);
  }
  await writeDiscoveryFiles(routes.filter(route => route.robots.startsWith('index')));
  await rm(TEMP, { recursive: true, force: true });

  console.log(`Built ${routes.length} routes in ${OUTPUT} (${prerendered} prerendered)`);
  console.log(`Social image: ${SOCIAL_IMAGE}`);
}

await build();
