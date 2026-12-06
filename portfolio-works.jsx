// ── Works Page ────────────────────────────────────────────────
function WorksPage() {
  const projects = window.PROJECTS.filter(project => !project.hidden);
  return (
    <section className="content-section works-page">
      <div className="page-shell">
        <FadeIn>
          <header className="works-head">
            <h1>Works</h1>
            <p className="lede">Projects I’ve built while studying for my Master of Information Technology and Systems at the University of Tasmania.</p>
          </header>
        </FadeIn>

        {projects[0] && <WorksCard project={projects[0]} lead />}

        <div className="works-grid">
          {projects.slice(1).map(project => <WorksCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

function WorksCard({ project, lead = false }) {
  return (
    <NavTo to={`/works/${project.id}`} className={`project-card-link${lead ? ' project-card-link--lead' : ''}`}>
      <div className="project-card-media">
        <img src={project.image} alt="" referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div className="project-card-body">
        {lead && project.badge && <p className="project-card-badge">{project.badge}</p>}
        <div className="project-card-meta">
          <h2>{project.title}</h2>
          <span className="meta-label">{project.year}</span>
        </div>
        <p className="project-card-desc">{project.desc}</p>
        <div className="tag-list" aria-label={`${project.title} tags`}>
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </NavTo>
  );
}

function ProjectCoverMedia({ project }) {
  if (project.video) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={project.video.poster}
        aria-label={`${project.title} product demonstration`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <source src={project.video.webm} type="video/webm" />
        <source src={project.video.mp4} type="video/mp4" />
      </video>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      referrerPolicy="no-referrer"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    />
  );
}

// ── Project Detail ────────────────────────────────────────────
const SECTIONS = [
  { key: 'summary', label: 'TL;DR', field: 'summary' },
  { key: 'prototypeWalkthrough', label: 'Prototype Walkthrough', field: 'prototypeWalkthrough' },
  { key: 'tools', label: 'Tech Stack', field: 'tools' },
  { key: 'overview', label: 'Overview', field: 'overview' },
  { key: 'metrics', label: 'Metrics', field: 'metrics' },
  { key: 'problemStatement', label: 'Problem', field: 'problemStatement' },
  { key: 'solution', label: 'Solution', field: 'solution' },
  { key: 'beforeAfter', label: 'Before / After', field: 'beforeAfter' },
  { key: 'keyDeliverables', label: 'Key Features', field: 'keyDeliverables' },
  { key: 'requirementsSample', label: 'Requirements Sample', field: 'requirementsSample' },
  { key: 'myContribution', label: 'My Contribution', field: 'myContribution' },
  { key: 'skillsDemonstrated', label: 'Skills Demonstrated', field: 'skillsDemonstrated' },
  { key: 'engineeringDecisions', label: 'Engineering Decisions', field: 'engineeringDecisions' },
  { key: 'challengeApproachPairs', label: 'Challenges + Approaches', field: 'challengeApproachPairs' },
  { key: 'challenges', label: 'Challenges', field: 'challenges' },
  { key: 'approaches', label: 'Approaches', field: 'approaches' },
  { key: 'outcomes', label: 'Outcomes', field: 'outcomes' },
  { key: 'buildNotes', label: 'Build Notes', field: 'buildNotes' },
  { key: 'nextStage', label: "What's Next", field: 'nextStage' },
];

const TECH_STACK_ICONS = {
  'AWS Bedrock': { url: 'assets/tool-icons/aws-bedrock.svg' },
  'Claude': { url: 'assets/tool-icons/claude-code.svg' },
  'AWS Step Functions': { url: 'assets/tool-icons/aws-stepfunctions.svg' },
  'AWS Lambda': { url: 'assets/tool-icons/aws-lambda.svg' },
  'Amazon S3': { url: 'assets/tool-icons/aws-s3.svg' },
  'Next.js': { url: 'assets/tool-icons/nextjs.svg' },
  React: { url: 'assets/tool-icons/react.svg' },
  TypeScript: { url: 'assets/tool-icons/typescript.svg' },
  Prisma: { url: 'assets/tool-icons/prisma.svg' },
  Supabase: { url: 'assets/tool-icons/supabase.svg' },
  PostgreSQL: { url: 'assets/tool-icons/postgresql.svg' },
  Vercel: { url: 'assets/tool-icons/vercel.svg' },
  'Tailwind CSS': { url: 'assets/tool-icons/tailwindcss.svg' },
  Figma: { url: 'assets/tool-icons/figma.svg' },
  Miro: { url: 'assets/tool-icons/miro.svg' },
  Jira: { url: 'assets/tool-icons/jira.svg' },
  Confluence: { url: 'assets/tool-icons/confluence.svg' },
  'IBM watsonx.ai': { url: 'assets/tool-icons/ibm-watsonx.svg' },
  'AI-assisted guidance': { url: 'assets/tool-icons/codex.svg' },
  'Service Design': { url: 'assets/tool-icons/figjam.svg' },
  'Design Thinking methods': { url: 'assets/tool-icons/figjam.svg' },
};

const DEFAULT_SECTION_ORDER = [
  'summary', 'recognition', 'prototypeWalkthrough', 'tools', 'overview', 'metrics',
  'problemStatement', 'goals', 'solution', 'beforeAfter', 'keyDeliverables',
  'requirementsSample', 'myContribution', 'timeline', 'architecture', 'modules', 'gallery', 'skillsDemonstrated', 'engineeringDecisions',
  'challengeApproachPairs', 'challenges', 'approaches', 'tradeoffs', 'lessons',
  'outcomes', 'buildNotes', 'nextStage', 'screenshots',
];

function getSectionDefs(project, buildNotes, galleryItems = []) {
  const hasPairs = !!project.challengeApproachPairs;
  return {
    summary: { label: 'TL;DR', compact: true, has: !!project.summary, render: () => <Summary summary={project.summary} /> },
    recognition: { label: 'Recognition', has: !!project.award, render: () => <RecognitionBlock award={project.award} /> },
    prototypeWalkthrough: { label: 'Prototype Walkthrough', has: !!project.prototypeWalkthrough, render: () => <PrototypeWalkthrough walkthrough={project.prototypeWalkthrough} prototypeUrl={project.prototypeUrl} projectTitle={project.title} /> },
    tools: { label: project.toolsLabel || 'Tech Stack', has: !!project.tools, render: () => <TechStackList tools={project.tools} /> },
    overview: { label: 'Overview', has: !!project.overview, render: () => <TextBlock content={project.overview} /> },
    metrics: { label: 'Metrics', compact: true, has: !!project.metrics, render: () => <MetricStrip metrics={project.metrics} /> },
    problemStatement: { label: 'Problem', emphasis: true, has: !!project.problemStatement, render: () => (
      project.problemQuote
        ? <PullQuote quote={project.problemQuote} supporting={project.problemStatement} supportingOutside={project.quoteSupportingOutside} />
        : <TextBlock content={project.problemStatement} variant="quote" />
    ) },
    goals: { label: 'Goals', has: !!project.goals, render: () => <CardGrid items={project.goals} /> },
    solution: { label: 'Solution', has: !!project.solution, render: () => (
      <>
        <TextBlock content={project.solution} />
        {project.conceptTranslations && <div className="case-gap"><ConceptTranslationTable items={project.conceptTranslations} /></div>}
        {project.stakeholderNeeds && <div className="case-gap"><StakeholderNeedTable items={project.stakeholderNeeds} /></div>}
        {project.solutionFollowup && <div className="case-gap"><TextBlock content={project.solutionFollowup} /></div>}
      </>
    ) },
    beforeAfter: { label: 'Before / After', compact: true, has: !!project.beforeAfter, render: () => <BeforeAfter pairs={project.beforeAfter} /> },
    keyDeliverables: { label: 'Key Features', has: !!project.keyDeliverables, render: () => <CardGrid items={project.keyDeliverables} /> },
    requirementsSample: { label: 'Requirements Sample', has: !!project.requirementsSample, render: () => <RequirementsSample sample={project.requirementsSample} /> },
    myContribution: { label: 'My Contribution', has: !!project.myContribution, render: () => (
      <>
        <TextBlock content={project.myContribution} />
        {project.workPhases && <div className="case-gap"><WorkPhaseList phases={project.workPhases} /></div>}
      </>
    ) },
    timeline: { label: 'End-to-end delivery', has: !!project.timeline, render: () => <DeliveryTimeline stages={project.timeline} /> },
    architecture: { label: 'System Architecture', has: !!project.architecture, render: () => <ArchitectureBlock architecture={project.architecture} title={project.title} /> },
    modules: { label: 'Features', has: !!project.modules, render: () => <BentoGrid items={project.modules} /> },
    gallery: { label: 'Screens', has: galleryItems.length > 0, render: () => <ScreenGallery items={galleryItems} /> },
    skillsDemonstrated: { label: 'Skills Demonstrated', has: !!project.skillsDemonstrated, render: () => <TagList items={project.skillsDemonstrated} /> },
    engineeringDecisions: { label: 'Engineering Decisions', has: !!project.engineeringDecisions, render: () => <LineList items={project.engineeringDecisions} /> },
    challengeApproachPairs: { label: 'Challenges + Approaches', has: hasPairs, render: () => <ChallengeApproachGrid pairs={project.challengeApproachPairs} /> },
    challenges: { label: 'Challenges', has: !!project.challenges && !hasPairs, render: () => <NumberedList items={project.challenges} /> },
    approaches: { label: 'Approaches', has: !!project.approaches && !hasPairs, render: () => <LineList items={project.approaches} /> },
    tradeoffs: { label: 'Trade-offs & Design Decisions', has: !!project.tradeoffs, render: () => <TradeoffList items={project.tradeoffs} /> },
    lessons: { label: 'Lessons Learned', has: !!project.lessons, render: () => <LineList items={project.lessons} /> },
    outcomes: { label: 'Outcomes', emphasis: true, has: !!project.outcomes, render: () => <OutcomeList items={project.outcomes} layout={project.outcomeLayout} /> },
    buildNotes: { label: 'Build Notes', has: buildNotes.length > 0, render: () => <BuildNotesList notes={buildNotes} /> },
    nextStage: { label: "What's Next", has: !!project.nextStage && project.id !== 'sabaihub', render: () => (
      <>
        <TextBlock content={project.nextStage} />
        {project.plannedImprovements && <div className="case-gap"><CardGrid items={project.plannedImprovements} /></div>}
      </>
    ) },
    screenshots: { label: 'Screenshots', has: !!project.screenshots, render: () => <ScreenshotsBlock screenshots={project.screenshots} /> },
  };
}

function ArchitectureBlock({ architecture, title }) {
  return (
    <div>
      <div className="case-figure">
        <img src={architecture.image} alt={`${title} system architecture`} referrerPolicy="no-referrer" />
      </div>
      {architecture.caption && <div className="case-gap"><TextBlock content={architecture.caption} /></div>}
    </div>
  );
}

function RequirementsSample({ sample }) {
  return (
    <div className="case-req">
      <div className="case-req-story">
        <p className="meta-label">User story</p>
        <p className="case-req-story-text">{sample.story}</p>
      </div>

      <div>
        <h3 className="case-subhead">Acceptance criteria</h3>
        <ol className="case-req-list">
          {sample.acceptanceCriteria.map((c, i) => (
            <li key={i}>
              <span className="meta-label case-req-code">AC-{String(i + 1).padStart(2, '0')}</span>
              <span>{c}</span>
            </li>
          ))}
        </ol>
      </div>

      {sample.traceNote && (
        <p className="case-req-trace">
          <strong>Traceability: </strong>
          {sample.traceNote}
        </p>
      )}

      {sample.prioritisation && (
        <div>
          <h3 className="case-subhead">Prioritisation: MVP order</h3>
          <ol className="case-req-list">
            {sample.prioritisation.map((row, i) => (
              <li key={row.item}>
                <span className="meta-label case-req-code">P-{String(i + 1).padStart(2, '0')}</span>
                <span><strong>{row.item}</strong> <span className="case-req-basis">{row.basis}</span></span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

function BentoGrid({ items }) {
  // Two columns: a wide card takes a full row, and a lone last card also takes the full row.
  let col = 0;
  const spans = items.map((it, i) => {
    if (it.wide) { col = 0; return true; }
    const alone = i === items.length - 1 && col === 0;
    col = alone ? 0 : (col + 1) % 2;
    return alone;
  });
  return (
    <div className="case-bento">
      {items.map((it, i) => (
        <div key={it.name} className={`case-bento-card${spans[i] ? ' case-bento-card--wide' : ''}`}>
          <h3>{it.name}</h3>
          {it.bullets ? (
            <ul>
              {it.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
          ) : (
            <p>{it.points}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function ModuleTable({ modules }) {
  return (
    <div className="case-table case-table--narrow">
      {modules.map(m => (
        <div key={m.name} className="case-table-row">
          <span className="case-table-key">{m.name}</span>
          <p>{m.points}</p>
        </div>
      ))}
    </div>
  );
}

function TradeoffList({ items }) {
  return (
    <ol className="case-tradeoffs">
      {items.map((it, i) => (
        <li key={i}>
          <h3>{it.choice}</h3>
          <p>{it.why}</p>
        </li>
      ))}
    </ol>
  );
}

function ScreenshotsBlock({ screenshots }) {
  if (screenshots && screenshots.todo) {
    return (
      <p className="case-placeholder">
        Product screenshots coming soon{screenshots.note ? `: ${screenshots.note}` : ''}.
      </p>
    );
  }
  const shots = Array.isArray(screenshots) ? screenshots : [];
  return (
    <div className="case-shots">
      {shots.map((s, i) => (
        <figure key={i}>
          <div className="case-figure">
            <img src={s.src} alt={s.caption || ''} referrerPolicy="no-referrer" />
          </div>
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

// Probes each expected screenshot and keeps only the ones that load, so a
// missing file never renders a broken image and an empty gallery hides itself.
function useLoadedGallery(gallery) {
  const [loaded, setLoaded] = React.useState([]);
  React.useEffect(() => {
    if (!gallery || !gallery.items) { setLoaded([]); return undefined; }
    let cancelled = false;
    const found = new Array(gallery.items.length).fill(null);
    let pending = gallery.items.length;
    const finish = () => {
      pending -= 1;
      if (pending === 0 && !cancelled) setLoaded(found.filter(Boolean));
    };
    gallery.items.forEach((item, i) => {
      const probe = new Image();
      const src = `/${gallery.dir}${item.file}`;
      probe.onload = () => { found[i] = { ...item, src, width: probe.naturalWidth, height: probe.naturalHeight }; finish(); };
      probe.onerror = finish;
      probe.src = src;
    });
    return () => { cancelled = true; };
  }, [gallery]);
  return loaded;
}

function ScreenGallery({ items }) {
  return (
    <div>
      <p className="case-intro">
        Screens from the Amigos Translate staff web platform.
      </p>
      <ul className="case-gallery">
        {items.map(item => (
          <li key={item.file}>
            <figure>
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                onError={e => { const li = e.currentTarget.closest('li'); if (li) li.hidden = true; }}
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecognitionBlock({ award }) {
  return (
    <div className="case-award">
      <AwardDetails award={award} />
      <AwardPhotos award={award} />
    </div>
  );
}

function DeliveryTimeline({ stages }) {
  return (
    <div>
      <p className="case-intro">
        One person carried the work from the first conversation to the release, switching between analyst, product owner, and developer as each stage needed.
      </p>
      <ol className="case-timeline">
        {stages.map((stage, i) => (
          <li key={stage.stage}>
            <span className="case-timeline-marker display-numeral" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div className="case-timeline-body">
              <h3>{stage.stage}</h3>
              <p>{stage.copy}</p>
              <ul className="case-timeline-hats tag-list" aria-label="Roles involved">
                {stage.hats.map(hat => <li key={hat}>{hat}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectDetailPage({ id, collection = window.PROJECTS, backTo = "/works", backLabel = "Back to Works", disablePrevNext = false }) {
  const { navigate } = useRouter();
  const project = collection.find(p => p.id === id);
  const [activeKey, setActiveKey] = React.useState(null);

  React.useEffect(() => {
    if (!project) navigate(backTo);
  }, [project]);

  const galleryItems = useLoadedGallery(project && project.gallery);

  // Quiet scroll-spy for the desktop contents list (re-runs when the gallery adds a section).
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const targets = Array.from(document.querySelectorAll('.case-section'));
    if (!targets.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveKey(visible[0].target.id);
    }, { rootMargin: '-15% 0px -70% 0px' });
    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, [project, galleryItems.length]);

  if (!project) return null;

  const idx = collection.findIndex(p => p.id === id);
  const prev = disablePrevNext ? null : (collection[idx - 1] || null);
  const next = disablePrevNext ? null : (collection[idx + 1] || null);
  const buildNotes = project.id === 'sabaihub' ? (window.BUILD_NOTES || []).filter(note => note.parentId === 'sabaihub') : [];
  const sectionLabel = (key, fallback) => project.sectionLabels?.[key] || fallback;
  const sectionDefs = getSectionDefs(project, buildNotes, galleryItems);
  const sectionOrder = project.sectionOrder || DEFAULT_SECTION_ORDER;
  const orderedSections = sectionOrder
    .map(key => ({ key, def: sectionDefs[key] }))
    .filter(x => x.def && x.def.has);
  const visibleSections = orderedSections.map(({ key, def }) => ({ key, label: sectionLabel(key, def.label) }));
  const scrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 112;
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  const isArticle = project.type === 'article';

  return (
    <article className={`case-page${isArticle ? ' case-page--article' : ''}`}>
      <div className="page-shell">

        <FadeIn>
          <NavTo to={backTo} className="case-back">
            <IconArrowLeft size={14} /> {backLabel}
          </NavTo>
        </FadeIn>

        <FadeIn delay={0.05}>
          <header className="case-hero">
            <p className="case-kicker">
              <span className="meta-label">{project.year}</span>
              {project.badge && (
                <span className="case-badge">
                  <IconTrophy size={14} />
                  <span>{project.badge}</span>
                </span>
              )}
            </p>
            <h1 className="case-title">{project.title}</h1>
            <p className="lede case-desc">{project.desc}</p>
            {project.prototypeUrl && (
              <div className="hero-actions case-hero-actions">
                <ExternalProjectLink href={project.prototypeUrl} label="Try the prototype" primary />
              </div>
            )}
          </header>
        </FadeIn>

        {isArticle ? (
          <FadeIn delay={0.1}>
            <ArticleContextBlock note={project} />
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <div className="case-cover card-media">
              <ProjectCoverMedia project={project} />
            </div>
          </FadeIn>
        )}

        <div className="case-layout">
          <aside className="case-toc" aria-label="Contents">
            <p className="meta-label case-toc-title">Contents</p>
            {visibleSections.map(({ key, label }) => (
              <TocLink key={key} label={sectionLabel(key, label)} active={activeKey === key} onClick={() => scrollTo(key)} />
            ))}
          </aside>

          <MobileToc
            sections={visibleSections}
            getLabel={sectionLabel}
            onSelect={scrollTo}
          />

          <div className="case-main">
            {orderedSections.map(({ key, def }) => (
              <CaseSection key={key} id={key} label={sectionLabel(key, def.label)} compact={def.compact} emphasis={def.emphasis}>
                {def.render()}
              </CaseSection>
            ))}
          </div>
        </div>

        {!disablePrevNext && (prev || next) && (
          <nav className="case-prevnext" aria-label="More case studies">
            {prev && <PrevNextCard project={prev} dir="prev" />}
            {next && <PrevNextCard project={next} dir="next" />}
          </nav>
        )}

      </div>
    </article>
  );
}

function TocLink({ label, onClick, active = false }) {
  return (
    <button type="button" onClick={onClick} className="case-toc-link" aria-current={active ? 'location' : undefined}>
      {label}
    </button>
  );
}

function MobileToc({ sections, getLabel, onSelect }) {
  const [open, setOpen] = React.useState(false);

  const selectSection = (key) => {
    setOpen(false);
    window.setTimeout(() => onSelect(key), 0);
  };

  return (
    <nav className="case-mobile-toc" aria-label="Page contents">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
        className="case-mobile-toc-toggle"
      >
        <span className="case-mobile-toc-label">
          <IconMenu size={16} />
          <span>Contents</span>
        </span>
        <span className="case-mobile-toc-sign" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="case-mobile-toc-list">
          {sections.map(({ key, label }, index) => (
            <button key={key} type="button" onClick={() => selectSection(key)}>
              <span className="meta-label">{String(index + 1).padStart(2, '0')}</span>
              <span>{getLabel(key, label)}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

const INLINE_PATTERN = /(==[^=]+==|\*\*[^*]+\*\*|__[^_]+__)/g;

function renderInline(text, keyBase) {
  const parts = String(text).split(INLINE_PATTERN).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return <mark key={`${keyBase}-${i}`} className="case-mark">{part.slice(2, -2)}</mark>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${keyBase}-${i}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return <u key={`${keyBase}-${i}`} className="case-underline">{part.slice(2, -2)}</u>;
    }
    return part;
  });
}

function TextBlock({ content, variant }) {
  const items = Array.isArray(content) ? content : [content];
  return (
    <div className={`case-prose${variant === 'quote' ? ' case-prose--quote' : ''}`}>
      {items.map((item, i) => (
        <p key={i}>{renderInline(item, i)}</p>
      ))}
    </div>
  );
}

function ExternalProjectLink({ href, label, primary = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`button-link${primary ? ' button-link--primary' : ''}`}
    >
      {label}
      <IconExternalLink size={14} />
    </a>
  );
}

function PrototypeWalkthrough({ walkthrough, prototypeUrl, projectTitle }) {
  const embedUrl = `https://www.youtube.com/embed/${walkthrough.youtubeId}`;
  return (
    <div>
      <div className="case-video card-media">
        <iframe
          title={`${projectTitle} prototype walkthrough`}
          src={embedUrl}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
      {walkthrough.description && <p className="case-intro case-intro--after">{walkthrough.description}</p>}
      {prototypeUrl && (
        <div className="case-gap">
          <ExternalProjectLink href={prototypeUrl} label={walkthrough.linkLabel || 'Open prototype'} />
        </div>
      )}
    </div>
  );
}

function Summary({ summary }) {
  const rows = [
    { label: 'What it is',  text: summary.what },
    { label: 'My role',     text: summary.did },
    { label: 'The result',  text: summary.result },
  ].filter(r => r.text);
  return (
    <dl className="case-summary">
      {rows.map(row => (
        <div key={row.label}>
          <dt className="meta-label">{row.label}</dt>
          <dd>{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function BeforeAfter({ pairs }) {
  const cols = [
    { label: 'Before', items: pairs.before, cls: 'before', symbol: '−' },
    { label: 'After',  items: pairs.after,  cls: 'after',  symbol: '+' },
  ];
  return (
    <div className="case-ba">
      {cols.map(col => (
        <div key={col.label} className={`case-ba-col case-ba-col--${col.cls}`}>
          <h3 className="case-ba-label">{col.label}</h3>
          <ul>
            {col.items.map((item, j) => (
              <li key={j}>
                <span aria-hidden="true" className="case-ba-symbol">{col.symbol}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MetricStrip({ metrics }) {
  return (
    <ul className="case-metrics">
      {metrics.map(metric => (
        <li key={metric.value + metric.label}>
          <span className="case-metric-value">{metric.value}</span>
          <span className="case-metric-label">{metric.label}</span>
        </li>
      ))}
    </ul>
  );
}

function PullQuote({ quote, supporting, supportingOutside = false }) {
  const supportItems = Array.isArray(supporting) ? supporting : [supporting];
  const support = (
    <div className="case-prose case-pullquote-support">
      {supportItems.map((item, i) => <p key={i}>{renderInline(item, i)}</p>)}
    </div>
  );
  return (
    <div>
      <figure className="case-pullquote">
        <blockquote><p>{quote}</p></blockquote>
        {!supportingOutside && support}
      </figure>
      {supportingOutside && <div className="case-gap">{support}</div>}
    </div>
  );
}

function CardGrid({ items }) {
  return (
    <ol className={`case-cards case-cards--n${items.length}`}>
      {items.map((item, i) => (
        <li key={i}>
          <span className="display-numeral case-card-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <p>{item}</p>
        </li>
      ))}
    </ol>
  );
}

function StakeholderNeedTable({ items }) {
  return (
    <div className="case-table case-table--narrow">
      <div className="case-table-head" aria-hidden="true">
        <span className="meta-label">Stakeholder</span>
        <span className="meta-label">What they need</span>
      </div>
      {items.map(item => (
        <div key={item.role} className="case-table-row">
          <span className="case-table-key">{item.role}</span>
          <p>{item.need}</p>
        </div>
      ))}
    </div>
  );
}

function WorkPhaseList({ phases }) {
  return (
    <div className="case-table case-table--narrow">
      {phases.map((item, i) => (
        <div key={item.phase} className="case-table-row">
          <span className="case-table-key">
            <span className="meta-label case-table-num">{String(i + 1).padStart(2, '0')}</span>
            {item.phase}
          </span>
          <p>{item.detail}</p>
        </div>
      ))}
    </div>
  );
}

function ConceptTranslationTable({ items }) {
  return (
    <div className="case-table case-table--wide">
      <div className="case-table-head" aria-hidden="true">
        <span className="meta-label">Workflow concept</span>
        <span className="meta-label">Architecture shape</span>
      </div>
      {items.map(item => (
        <div key={item.concept} className="case-table-row">
          <span className="case-table-key">{item.concept}</span>
          <p>{item.architecture}</p>
        </div>
      ))}
    </div>
  );
}

function BuildNotesList({ notes }) {
  return (
    <div>
      <p className="case-intro">
        Deeper notes on the product decisions, architecture, and delivery workflow behind SabaiHub.
      </p>
      <ul className="index-list build-notes-list">
        {notes.map(note => (
          <li key={note.id}>
            <NavTo to={`/writing/${note.id}`} className="build-note-link">
              <span className="build-note-title">{note.title}</span>
              <IconArrowUpRight size={18} className="build-note-arrow" />
            </NavTo>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TagList({ items }) {
  return (
    <ul className="tag-list case-tags">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function TechStackList({ tools }) {
  return (
    <ul className="case-tools">
      {tools.map(tool => {
        const icon = TECH_STACK_ICONS[tool];
        return (
          <li key={tool}>
            <span className="case-tool-icon">
              {icon ? (
                <img src={icon.url} alt="" width="20" height="20" referrerPolicy="no-referrer" />
              ) : (
                <span className="meta-label">{tool.slice(0, 2)}</span>
              )}
            </span>
            <span className="case-tool-name">{tool}</span>
          </li>
        );
      })}
    </ul>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="case-numbered">
      {items.map((item, i) => (
        <li key={i}>
          <span className="display-numeral case-numbered-num" aria-hidden="true">{i + 1}</span>
          <p>{item}</p>
        </li>
      ))}
    </ol>
  );
}

function ChallengeApproachGrid({ pairs }) {
  return (
    <div className="case-pairs">
      {pairs.map((pair, i) => (
        <div key={i} className="case-pair">
          <div className="case-pair-challenge">
            <h3 className="meta-label">Challenge {String(i + 1).padStart(2, '0')}</h3>
            <p>{pair.challenge}</p>
          </div>
          <div className="case-pair-approach">
            <h3 className="meta-label">Approach</h3>
            <p>{pair.approach}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function LineList({ items }) {
  return (
    <ul className="case-lines">
      {items.map((item, i) => <li key={i}><p>{item}</p></li>)}
    </ul>
  );
}

function OutcomeList({ items, layout = 'grid' }) {
  return (
    <ul className={`case-outcomes${layout === 'horizontal' ? ' case-outcomes--list' : ''}`}>
      {items.map((item, i) => (
        <li key={i}>
          <span aria-hidden="true" className="case-outcome-mark" />
          <p>{item}</p>
        </li>
      ))}
    </ul>
  );
}

function SectionDivider() {
  return <div aria-hidden="true" className="rule-thin" />;
}

function CaseSection({ id, label, children, compact = false, emphasis = false }) {
  return (
    <section id={id} className={`case-section${emphasis ? ' case-section--emphasis' : ''}${compact ? ' case-section--compact' : ''}`} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{label}</h2>
      <div className="case-section-body">{children}</div>
    </section>
  );
}

function PrevNextCard({ project, dir }) {
  const cover = project.image || (project.video && project.video.poster) || null;
  return (
    <NavTo to={`/works/${project.id}`} className={`case-pn case-pn--${dir}`}>
      {cover && (
        <span className="case-pn-media card-media">
          <img src={cover} alt="" loading="lazy" referrerPolicy="no-referrer" />
        </span>
      )}
      <span className="meta-label case-pn-dir">
        {dir === 'prev' ? <><IconArrowLeft size={12} /> Previous</> : <>Next <IconArrowUpRight size={12} /></>}
      </span>
      <span className="case-pn-title">{project.title}</span>
    </NavTo>
  );
}

// ── Article context block + Writing page ─────────────────────
const ARTICLE_DOMAINS = {
  sabaihub: 'SaaS · shop operations',
  'connection-copilot': 'AI · utility workflows',
  'ba-practice': 'BA method · discovery & requirements',
};
const GENERIC_ARTICLE_TAGS = ['Article', 'Build Note'];

function articleSkills(note) {
  return (note.tags || []).filter(t => !GENERIC_ARTICLE_TAGS.includes(t));
}

function ArticleContextBlock({ note }) {
  const parent = (window.PROJECTS || []).find(p => p.id === note.parentId);
  const projectRoute = parent ? `/works/${parent.id}` : null;
  const role = note.role || 'Founder & Software Engineer';
  const domain = note.domain || ARTICLE_DOMAINS[note.parentId] || null;
  const skills = articleSkills(note);

  const rows = [
    parent && { label: 'Project', node: (
      <NavTo to={projectRoute} className="case-context-link">
        {parent.title} <IconArrowUpRight size={14} />
      </NavTo>
    ) },
    { label: 'Role', node: <span>{role}</span> },
    domain && { label: 'Domain', node: <span>{domain}</span> },
    skills.length > 0 && { label: 'Skills', node: (
      <span className="tag-list">
        {skills.map(s => <span key={s}>{s}</span>)}
      </span>
    ) },
  ].filter(Boolean);

  return (
    <section className="case-context" aria-labelledby="article-context-heading">
      <h2 id="article-context-heading" className="case-context-title">Context</h2>
      <dl className="case-context-list">
        {rows.map(r => (
          <div key={r.label}>
            <dt className="meta-label">{r.label}</dt>
            <dd>{r.node}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function estimateReadTime(note) {
  const parts = [];
  const collect = (v) => {
    if (!v) return;
    if (typeof v === 'string') parts.push(v);
    else if (Array.isArray(v)) v.forEach(collect);
    else if (typeof v === 'object') Object.values(v).forEach(collect);
  };
  ['desc', 'overview', 'problemStatement', 'problemQuote', 'solution', 'keyDeliverables', 'myContribution', 'engineeringDecisions', 'challenges', 'approaches', 'challengeApproachPairs', 'beforeAfter', 'outcomes', 'summary', 'nextStage'].forEach(k => collect(note[k]));
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
}

function groupWritingByProject() {
  const notes = window.BUILD_NOTES || [];
  const projOrder = (window.PROJECTS || []).map(p => p.id);
  const groups = [];
  const byId = {};
  notes.forEach(note => {
    const pid = note.parentId || 'general';
    if (!byId[pid]) { byId[pid] = { id: pid, notes: [] }; groups.push(byId[pid]); }
    byId[pid].notes.push(note);
  });
  groups.sort((a, b) => projOrder.indexOf(a.id) - projOrder.indexOf(b.id));
  return groups;
}

function WritingPage() {
  const groups = groupWritingByProject();
  const total = (window.BUILD_NOTES || []).length;
  return (
    <section className="content-section writing-page">
      <div className="page-shell">
        <FadeIn>
          <header className="writing-head">
            <h1>Writing</h1>
            <p className="lede">Write-ups on discovery, requirements, and delivery, grouped by the work they came from. Pick a group to read its pieces.</p>
            <span className="meta-label">{total} pieces</span>
          </header>
        </FadeIn>
        <ul className="index-list writing-hub">
          {groups.map((group, i) => (
            <li key={group.id}>
              <FadeInView delay={i * 0.06}>
                <WritingHubCard group={group} />
              </FadeInView>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WritingHubCard({ group }) {
  const project = (window.PROJECTS || []).find(p => p.id === group.id);
  const name = project ? project.title : 'BA Practice';
  const tagline = ARTICLE_DOMAINS[group.id] || null;
  const count = group.notes.length;
  const label = `${count} ${count === 1 ? 'piece' : 'pieces'}`;
  const themes = [...new Set(group.notes.flatMap(articleSkills))].slice(0, 6);
  return (
    <NavTo to={`/writing/${group.id}`} className="writing-hub-link">
      <div className="writing-hub-main">
        <h2 className="build-note-title">{name}</h2>
        {tagline && <p className="writing-hub-tagline">{tagline}</p>}
      </div>
      <div className="writing-hub-side">
        {themes.length > 0 && (
          <div className="tag-list" aria-label={`${name} themes`}>
            {themes.map(t => <span key={t}>{t}</span>)}
          </div>
        )}
        <span className="writing-hub-cta">
          <span className="meta-label">{label}</span>
          <span className="writing-hub-read">Read {label} <IconArrowUpRight size={14} /></span>
        </span>
      </div>
    </NavTo>
  );
}

function WritingProjectListPage({ projectId, navigate }) {
  const group = groupWritingByProject().find(g => g.id === projectId);
  React.useEffect(() => { if (!group) navigate('/writing'); }, [group]);
  if (!group) return null;
  return (
    <section className="content-section writing-page">
      <div className="page-shell">
        <FadeIn>
          <NavTo to="/writing" className="writing-back">
            <IconArrowLeft size={14} /> Back to Writing
          </NavTo>
        </FadeIn>
        <FadeInView><WritingProjectSection group={group} /></FadeInView>
      </div>
    </section>
  );
}

function WritingProjectSection({ group }) {
  const project = (window.PROJECTS || []).find(p => p.id === group.id);
  const name = project ? project.title : 'BA Practice';
  const tagline = ARTICLE_DOMAINS[group.id] || null;
  const count = group.notes.length;
  return (
    <div className="writing-group">
      <header className="writing-group-head">
        <div>
          <h1>{name}</h1>
          {tagline && <p className="writing-group-tagline">{tagline}</p>}
        </div>
        <div className="writing-group-meta">
          <span className="meta-label">{count} {count === 1 ? 'piece' : 'pieces'}</span>
          {project && (
            <NavTo to={`/works/${project.id}`} className="text-link writing-group-link">
              View project <IconArrowUpRight size={14} />
            </NavTo>
          )}
        </div>
      </header>
      <ul className="index-list writing-list">
        {group.notes.map(note => <li key={note.id}><WritingRow note={note} /></li>)}
      </ul>
    </div>
  );
}

function WritingRow({ note }) {
  const skills = articleSkills(note);
  const readTime = estimateReadTime(note);
  const meta = [readTime, ...skills.slice(0, 3)].join('  ·  ');
  return (
    <NavTo to={`/writing/${note.id}`} className="build-note-link writing-row">
      <h2 className="build-note-title">{note.title}</h2>
      <div className="writing-row-body">
        <p className="build-note-desc">{note.desc}</p>
        <span className="meta-label writing-row-meta">{[note.year, meta].filter(Boolean).join('  ·  ')}</span>
      </div>
      <span className="build-note-arrow" aria-hidden="true"><IconArrowUpRight size={22} /></span>
    </NavTo>
  );
}

window.WorksPage = WorksPage;
window.ProjectDetailPage = ProjectDetailPage;
window.WritingPage = WritingPage;
window.WritingProjectListPage = WritingProjectListPage;
window.ArticleContextBlock = ArticleContextBlock;
