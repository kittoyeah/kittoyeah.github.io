// ── Home Page ────────────────────────────────
const HOME_BUILD_NOTE_IDS = [
  'shipping-a-feature-through-the-full-sdlc',
  'ai-assisted-engineering-workflow',
  'technical-architecture-of-sabaihub',
];

function AwardPhotos({ award }) {
  return (
    <div className="award-photos">
      {award.photos.map(photo => (
        <figure className="award-photo" key={photo.src}>
          <img src={`/${photo.src}`} alt={photo.alt} width="768" height="1024" loading="lazy" />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function AwardDetails({ award }) {
  return (
    <dl className="award-details">
      <div><dt>Award</dt><dd>{award.name}</dd></div>
      <div><dt>Awarded by</dt><dd>{award.institution}</dd></div>
      <div><dt>Sponsor</dt><dd>{award.sponsor}</dd></div>
      <div><dt>Winning project</dt><dd>{award.project}</dd></div>
    </dl>
  );
}

function AmigoFeature({ project }) {
  if (!project || !project.award) return null;
  return (
    <section className="award-feature" aria-labelledby="amigo-feature-heading">
      <div className="page-shell">
        <p className="award-eyebrow">
          <IconTrophy size={16} />
          <span>Featured project · Award winner</span>
        </p>
        <h2 className="award-title" id="amigo-feature-heading">{project.title}</h2>
        <div className="award-body">
          <div className="award-copy">
            <p className="award-lede">
              A staff web platform and interpreter mobile app that replaced email and paper dispatch at a Hobart interpreting business. I took it from discovery as the business analyst through to design, build, and release as the developer.
            </p>
            <AwardDetails award={project.award} />
            <div className="tag-list" aria-label={`${project.title} stack`}>
              {project.tools.map(tool => <span key={tool}>{tool}</span>)}
            </div>
            <div className="hero-actions">
              <NavTo to={`/works/${project.id}`} className="button-link button-link--primary">
                Read the case study <IconArrowUpRight size={14} />
              </NavTo>
            </div>
          </div>
          <AwardPhotos award={project.award} />
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const amigo = window.PROJECTS.find(project => project.id === 'amigo');
  const projects = ['sabaihub', 'connection-copilot']
    .map(id => window.PROJECTS.find(project => project.id === id))
    .filter(Boolean);
  const achievements = window.ACHIEVEMENTS || [];
  const buildNotes = HOME_BUILD_NOTE_IDS
    .map(id => (window.BUILD_NOTES || []).find(note => note.id === id))
    .filter(Boolean);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="page-shell">
          <FadeIn>
            <div className="hero-intro">
              <div className="hero-copy">
                <h1 className="home-hero-title">
                  Turning business problems into <em>working software</em>
                </h1>
                <p className="hero-role">
                  <span className="hero-role-main">Software engineer · formerly business analyst and product owner</span>
                  <span className="hero-role-sub">Master of Information Technology and Systems · University of Tasmania</span>
                </p>
                <div className="hero-actions">
                  <NavTo to="/works" className="button-link button-link--primary">
                    View my projects <IconArrowUpRight size={14} />
                  </NavTo>
                  <a className="button-link" href="/assets/chris-kittichod-resume.pdf">
                    Open resume PDF <IconArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <div className="hero-proof">
                <img
                  className="hero-portrait"
                  src="/profile.jpg"
                  alt="Chris Kittichod"
                  width="768"
                  height="960"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <AmigoFeature project={amigo} />

      <section className="content-section" aria-labelledby="who-i-am-heading">
        <div className="page-shell">
          <div className="who-grid">
            <h2 id="who-i-am-heading">Who I <em>am</em></h2>
            <div className="who-copy">
              <p className="lede"><strong style={{ fontWeight: 'inherit' }}>Chris Kittichod</strong></p>
              <p>I am a software engineer who builds end to end: from the first conversation with the people who run a process, through data models, backend services, and web and mobile apps, to release and user acceptance testing.</p>
              <p>Before engineering I spent three years in business analysis and product ownership across insurance, health technology, and multi-tenant platforms in Thailand. That background is my edge: I understand the business problem before I write the first line of code.</p>
              <p>I am completing a Master of Information Technology and Systems at the University of Tasmania, and I build for Tasmanian businesses.</p>
              <ul>
                <li>Delivered Amigos Translate, a staff web platform and interpreter mobile app for a Hobart interpreting business.</li>
                <li>Built and launched SabaiHub, a SaaS for Thai massage shops in Australia.</li>
              </ul>
              {achievements.length > 0 && (
                <div className="proof-list" role="list" aria-label="Selected recognition">
                  {achievements.map(achievement => (
                    <div className="proof-item" role="listitem" key={achievement.title}>
                      <IconTrophy size={18} style={{ color: 'var(--color-proof)' }} />
                      <div>
                        <p className="proof-award">{achievement.award}</p>
                        <p className="proof-meta">{achievement.date ? `${achievement.title} · ${achievement.date}` : achievement.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <HowIWorkSection />

      <section className="content-section" aria-labelledby="selected-work-heading">
        <div className="page-shell">
          <div className="section-head section-head--split">
            <h2 id="selected-work-heading">More <em>projects</em></h2>
            <p>Independent and hackathon work that shows the same end-to-end approach.</p>
          </div>

          <div className="projects-compact">
            {projects.map(project => (
              <ProjectCardCompact key={project.id} project={project} />
            ))}
          </div>

          <div className="home-more">
            <NavTo to="/works" className="button-link">
              View all projects <IconArrowUpRight size={14} />
            </NavTo>
          </div>
        </div>
      </section>

      {buildNotes.length > 0 && (
        <section className="content-section" aria-labelledby="build-notes-heading">
          <div className="page-shell">
            <div className="section-head section-head--split">
              <h2 id="build-notes-heading">Build <em>notes</em></h2>
              <p>Short engineering write-ups on architecture, AI-assisted delivery, and shipping features, drawn from products I have built.</p>
            </div>
            <ul className="build-notes-list index-list">
              {buildNotes.map(note => (
                <li key={note.id}>
                  <NavTo to={`/writing/${note.id}`} className="build-note-link">
                    <span className="build-note-title">{note.title}</span>
                    <span className="build-note-desc">{note.desc}</span>
                    <span className="build-note-arrow" aria-hidden="true"><IconArrowUpRight size={22} /></span>
                  </NavTo>
                </li>
              ))}
            </ul>
            <div className="home-more">
              <NavTo to="/writing" className="button-link">
                All build notes <IconArrowUpRight size={14} />
              </NavTo>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function HowIWorkSection() {
  const steps = window.PROCESS_STEPS || [];

  return (
    <section className="content-section content-section--surface" aria-labelledby="how-i-work-heading">
      <div className="page-shell">
        <div className="section-head section-head--split">
          <h2 id="how-i-work-heading">How I <em>work</em></h2>
          <p>A practical path from an ambiguous workflow to a solution a delivery team can build and users can validate.</p>
        </div>

        <ol className="work-steps">
          {steps.map((step, index) => (
            <li className="work-step" key={step.title}>
              <span className="display-numeral process-step-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>

        <p className="toolkit-line">
          Selected toolkit: React · TypeScript · Node.js · Next.js · React Native · PostgreSQL · Prisma · Supabase · SQL · AWS · GitHub · Playwright · Claude Code · Jira · Confluence · Figma · Miro
        </p>
      </div>
    </section>
  );
}

function ProjectCardCompact({ project }) {
  return (
    <NavTo to={`/works/${project.id}`} className="project-card-compact">
      <div className="project-card-compact-media">
        <img src={project.image} alt="" referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div className="project-card-compact-body">
        <div className="project-card-meta">
          <h3>{project.title}</h3>
          <span className="meta-label">{project.year}</span>
        </div>
        <p>{project.desc}</p>
      </div>
    </NavTo>
  );
}

window.HomePage = HomePage;
