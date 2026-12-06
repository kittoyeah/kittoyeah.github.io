// ── Services Page ─────────────────────────────────
const SERVICE_BLOCKS = [
  {
    id: 'discover',
    title: 'Discover',
    summary: 'Business process analysis and improvement, before any software is chosen.',
    gets: [
      { term: 'Stakeholder interviews', desc: 'with owners, staff and customers, to see how the work is done today' },
      { term: 'Design Thinking workshops', desc: 'to frame the problem and get the team aligned' },
      { term: 'Process mapping', desc: 'the current process mapped end to end' },
      { term: 'Gap analysis', desc: 'bottlenecks, double handling and manual work, prioritised by impact' },
    ],
    photos: [
      { src: '/assets/workshop-design-thinking.webp', alt: 'Chris Kittichod speaking at a Design Thinking workshop', width: 1600, height: 1134 },
      { src: '/assets/workshop-flipchart.webp', alt: 'Chris Kittichod facilitating a workshop beside a flipchart of sticky notes', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'plan',
    title: 'Plan',
    summary: 'Solution design, from requirements to a scoped first release.',
    gets: [
      { term: 'Requirements', desc: 'functional requirements and user stories, prioritised with you' },
      { term: 'Solution design', desc: 'features, modules and data model for the new system' },
      { term: 'Technology selection', desc: 'platforms and tools that fit the business' },
      { term: 'Scope and roadmap', desc: 'an MVP for the first release and a roadmap for what follows' },
    ],
  },
  {
    id: 'build',
    title: 'Build',
    summary: 'Custom web and mobile applications, from business websites to internal systems.',
    gets: [
      { term: 'UX/UI design', desc: 'every screen designed around the people who use it' },
      { term: 'Development', desc: 'built in stages against the requirements we defined, with regular demos' },
      { term: 'Testing', desc: 'user acceptance testing with your team before go-live' },
      { term: 'Deployment and support', desc: 'hosting, staff training, maintenance and new features after launch' },
    ],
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
              <p className="lede about-lede">Digital transformation for Tasmanian businesses.</p>
              <p className="services-hero-prose">I improve business processes to lift productivity and efficiency, and move work off paper, spreadsheets and old systems into software that fits how you run.</p>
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
                <ul className="service-list">
                  {block.gets.map(item => <li key={item.term}><strong>{item.term}:</strong> {item.desc}</li>)}
                </ul>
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
