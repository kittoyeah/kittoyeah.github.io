// ── Services Page ─────────────────────────────────
const SERVICE_BLOCKS = [
  {
    id: 'discover',
    title: 'Discover',
    summary: 'Understand the problem before choosing a solution.',
    body: 'I use Design Thinking to find out what is really going wrong. I interview the people who do the work, run workshops that get everyone looking at the same picture, and map how the process runs today.',
    gets: [
      'Interviews with owners, staff and customers',
      'A Design Thinking workshop to frame the problem and align the team',
      'Journey and process maps of how the work runs today',
      'A problem statement everyone agrees on',
    ],
    proof: '20+ Design Thinking workshops for organisations including SCG, PTT EP and Central Group.',
    photos: [
      { src: '/assets/workshop-design-thinking.webp', alt: 'Chris Kittichod speaking at a Design Thinking workshop', width: 1600, height: 1134 },
      { src: '/assets/workshop-flipchart.webp', alt: 'Chris Kittichod facilitating a workshop beside a flipchart of sticky notes', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'plan',
    title: 'Plan',
    summary: 'Turn the problem into a system I can build.',
    body: 'I look at the legacy system or paper process you want to replace and design what takes its place: what the system does, how it is structured, which tools it runs on, and what goes into the first release.',
    gets: [
      'A review of the legacy system or paper process being replaced',
      'System design: data model, features and modules',
      'Tool and platform choices',
      'Scope, MVP and functional requirements',
    ],
    proof: 'Three years as a business analyst and product owner across insurance, health tech and a service marketplace.',
  },
  {
    id: 'build',
    title: 'Build',
    summary: 'Build it, test it, and put it in people’s hands.',
    body: 'I build the web and mobile apps myself, using agentic AI engineering, then go page by page and screen by screen to get the UX and UI right. I stay through testing and release until the people using it say it works.',
    gets: [
      'Staff web platforms and mobile apps',
      'Backend services, integrations and email workflows',
      'Screen-by-screen UX and UI refinement',
      'Testing, release and user acceptance',
    ],
    proof: 'Amigos Translate, a staff web platform and interpreter app, live in Hobart. Winner, University of Tasmania Outstanding ICT Individual Project.',
    link: { to: '/works/amigo', label: 'Read the Amigos case study' },
    photos: [
      { src: '/assets/amigos-translate-hero.webp', alt: 'Amigos Translate: staff web app jobs page beside the interpreter phone app showing a job offer', width: 2400, height: 1350, single: true },
    ],
  },
];

function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-hero content-section" aria-labelledby="services-page-heading">
        <div className="page-shell">
          <FadeIn>
            <div className="services-hero-copy">
              <h1 id="services-page-heading">Services</h1>
              <p className="lede about-lede">I help businesses plan and build software.</p>
              <p className="services-hero-prose">Bring me in while the problem is still fuzzy and I stay until the software is in use. There are three stages, and each one leads into the next.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {SERVICE_BLOCKS.map((block, index) => (
        <section
          className={`content-section service-block${index % 2 === 0 ? ' content-section--surface' : ''}`}
          key={block.id}
          aria-labelledby={`service-${block.id}-heading`}
        >
          <div className="page-shell">
            <div className="service-grid">
              <div className="service-head">
                <span className="display-numeral process-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h2 id={`service-${block.id}-heading`}>{block.title}</h2>
                <p className="lede service-summary">{block.summary}</p>
              </div>
              <div className="service-copy">
                <p>{block.body}</p>
                <h3 className="meta-label">What you get</h3>
                <ul className="service-list">
                  {block.gets.map(item => <li key={item}>{item}</li>)}
                </ul>
                <p className="service-proof">{block.proof}</p>
                {block.link && (
                  <p className="service-link">
                    <NavTo to={block.link.to} className="text-link">{block.link.label}</NavTo>
                  </p>
                )}
              </div>
            </div>
            {block.photos && (
              <div className={`service-photos${block.photos[0].single ? ' service-photos--single' : ''}`}>
                {block.photos.map(photo => (
                  <div className="card-media" key={photo.src}>
                    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="about-contact" aria-labelledby="services-contact-heading">
        <div className="page-shell services-contact">
          <h2 id="services-contact-heading">Let's <em>talk</em>.</h2>
          <p className="about-contact-lede">Have a process that still runs on email, paper or spreadsheets? Tell me about it.</p>
          <div className="hero-actions">
            <NavTo to="/about" className="button-link button-link--primary">
              Get in touch <IconArrowUpRight size={14} />
            </NavTo>
          </div>
        </div>
      </section>
    </div>
  );
}

window.ServicesPage = ServicesPage;
