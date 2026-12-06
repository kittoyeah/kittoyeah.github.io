// ── App + Router ──────────────────────────────────────────────
const SITE_URL = 'https://kittoyeah.github.io';
const DEFAULT_SEO = {
  title: 'Chris Kittichod | Software Engineer in Hobart, Tasmania',
  description: 'Hobart software engineer building web and mobile systems end to end. UTAS award winner for Amigos Translate, with a business analyst and product owner background.',
  type: 'website',
  robots: 'index, follow',
};

function canonicalUrl(path) {
  return `${SITE_URL}${path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`}`;
}

function absoluteAssetUrl(assetPath) {
  return /^https?:\/\//.test(assetPath)
    ? assetPath
    : `${SITE_URL}/${assetPath.replace(/^\/+/, '')}`;
}

function pageSeo(path) {
  if (path === '/') return { ...DEFAULT_SEO, path };
  if (path === '/about') {
    return {
      ...DEFAULT_SEO,
      path,
      title: 'About Chris Kittichod | Product Engineer and Business Analyst',
      description: 'How Chris Kittichod works: discovery, stakeholder alignment, requirements, product scope, validation, and delivery alongside engineering teams.',
      type: 'profile',
    };
  }
  if (path === '/services' || path === '/services/') {
    return {
      ...DEFAULT_SEO,
      path,
      title: 'Services | Chris Kittichod, Product Engineer in Hobart',
      description: 'Chris Kittichod helps Tasmanian businesses plan and build software: discovery with Design Thinking, system planning, and web and mobile builds.',
    };
  }
  if (path === '/works') {
    return {
      ...DEFAULT_SEO,
      path,
      title: 'Selected Work | Chris Kittichod',
      description: 'Case studies covering business analysis, system design, full-stack delivery, and AI-assisted product development.',
    };
  }

  if (path === '/writing' || path === '/writing/') {
    return {
      ...DEFAULT_SEO,
      path,
      title: 'Writing | Chris Kittichod',
      description: 'Long-form notes on the decisions, architecture, and delivery behind the software I build.',
      entity: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Writing by Chris Kittichod',
        url: canonicalUrl(path),
      },
    };
  }

  const writingPrefix = '/writing/';
  if (path.startsWith(writingPrefix)) {
    const seg = path.slice(writingPrefix.length).replace(/\/+$/, '');
    const isProjectList = (window.BUILD_NOTES || []).some(n => n.parentId === seg);
    if (isProjectList) {
      const parent = (window.PROJECTS || []).find(p => p.id === seg);
      const name = parent ? parent.title : seg;
      return {
        ...DEFAULT_SEO,
        path,
        title: `${name} — Writing | Chris Kittichod`,
        description: `Engineering write-ups from ${name}: architecture, decisions, and delivery.`,
        entity: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${name} writing by Chris Kittichod`,
          url: canonicalUrl(path),
        },
      };
    }
    const id = seg;
    const note = (window.BUILD_NOTES || []).find(item => item.id === id);
    if (note) {
      const isComplete = Boolean(note.summary && note.overview);
      const parent = (window.PROJECTS || []).find(p => p.id === note.parentId);
      return {
        ...DEFAULT_SEO,
        path,
        title: `${note.title} | Writing`,
        description: note.desc,
        type: 'article',
        robots: isComplete ? 'index, follow' : 'noindex, follow',
        entity: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: note.title,
          description: note.desc,
          url: canonicalUrl(path),
          image: absoluteAssetUrl(note.image),
          author: { '@id': `${SITE_URL}/#person` },
          ...(parent ? { isPartOf: { '@type': 'CreativeWork', name: parent.title, url: `${SITE_URL}/works/${parent.id}/` } } : {}),
        },
      };
    }
  }

  if (path.startsWith('/works/')) {
    const id = path.slice('/works/'.length);
    const project = (window.PROJECTS || []).find(item => item.id === id && !item.hidden);
    if (project) {
      return {
        ...DEFAULT_SEO,
        path,
        title: `${project.title} Case Study | Chris Kittichod`,
        description: project.desc,
        entity: {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.desc,
          url: canonicalUrl(path),
          image: absoluteAssetUrl(project.image),
          creator: { '@id': `${SITE_URL}/#person` },
        },
      };
    }
  }

  return {
    ...DEFAULT_SEO,
    path,
    title: 'Page Not Found | Chris Kittichod',
    description: 'The requested portfolio page could not be found.',
    robots: 'noindex, nofollow',
  };
}

function setSeoValue(selector, value, attribute = 'content') {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

function usePageSeo(path) {
  React.useEffect(() => {
    const seo = pageSeo(path);
    const url = canonicalUrl(path);
    document.title = seo.title;
    setSeoValue('[data-seo="description"]', seo.description);
    setSeoValue('[data-seo="robots"]', seo.robots);
    setSeoValue('[data-seo="canonical"]', url, 'href');
    setSeoValue('[data-seo="og:type"]', seo.type);
    setSeoValue('[data-seo="og:title"]', seo.title);
    setSeoValue('[data-seo="og:description"]', seo.description);
    setSeoValue('[data-seo="og:url"]', url);
    setSeoValue('[data-seo="twitter:title"]', seo.title);
    setSeoValue('[data-seo="twitter:description"]', seo.description);

    const schema = document.getElementById('page-schema');
    if (schema) {
      const entity = seo.entity || (
        path === '/about'
          ? {
              '@context': 'https://schema.org',
              '@type': 'ProfilePage',
              name: 'About Chris Kittichod',
              url,
              mainEntity: { '@id': `${SITE_URL}/#person` },
            }
          : path === '/works'
            ? {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: 'Selected Work by Chris Kittichod',
                url,
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'Chris Kittichod',
                url: SITE_URL,
              }
      );
      schema.textContent = JSON.stringify(entity);
    }
  }, [path]);
}

function Root() {
  return (
    <RouterProvider>
      <ThemeProvider>
        <AppInner />
      </ThemeProvider>
    </RouterProvider>
  );
}

function AppInner() {
  const { path, navigate } = useRouter();
  usePageSeo(path);

  let page = null;
  if (path === '/') {
    page = <HomePage />;
  } else if (path === '/about') {
    page = <AboutPage />;
  } else if (path === '/services' || path === '/services/') {
    page = <ServicesPage />;
  } else if (path === '/works' || path === '/works/') {
    page = <WorksPage />;
  } else if (path === '/writing' || path === '/writing/') {
    page = <WritingPage />;
  } else if (path.startsWith('/writing/')) {
    const seg = path.slice('/writing/'.length).replace(/\/+$/, '');
    const isProjectList = (window.BUILD_NOTES || []).some(n => n.parentId === seg);
    if (isProjectList) {
      page = <WritingProjectListPage projectId={seg} navigate={navigate} />;
    } else {
      const note = (window.BUILD_NOTES || []).find(n => n.id === seg);
      const parent = note ? (window.PROJECTS || []).find(p => p.id === note.parentId) : null;
      page = <ProjectDetailPage
        id={seg}
        collection={window.BUILD_NOTES || []}
        backTo={note ? `/writing/${note.parentId}` : '/writing'}
        backLabel={parent ? `Back to ${parent.title} writing` : 'Back to Writing'}
        disablePrevNext
      />;
    }
  } else if (path.startsWith('/works/sabaihub/build-notes/')) {
    const id = path.slice('/works/sabaihub/build-notes/'.length);
    page = <RedirectTo to={`/writing/${id}`} navigate={navigate} />;
  } else if (path.startsWith('/works/')) {
    const id = path.slice('/works/'.length);
    page = <ProjectDetailPage id={id} />;
  } else {
    page = <NotFoundPage onBack={() => navigate('/')} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Nav />
      <main id="main-content" style={{ flex: 1 }}>{page}</main>
      <Footer />
      <SearchFab />
      <CommandPalette />
    </div>
  );
}

function RedirectTo({ to, navigate }) {
  React.useEffect(() => { navigate(to); }, [to]);
  return null;
}

function NotFoundPage({ onBack }) {
  return (
    <section className="not-found">
      <div className="page-shell">
        <span className="mono-label">404</span>
        <h1>Page not <em>found</em></h1>
        <p>This page does not exist or has moved.</p>
        <button type="button" onClick={onBack} className="button-link button-link--primary">
          Back home <IconArrowUpRight size={14} />
        </button>
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
