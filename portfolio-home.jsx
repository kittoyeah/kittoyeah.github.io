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
              A staff web platform and interpreter mobile app that replaced email and paper dispatch at a Hobart interpreting business. I ran discovery as the business analyst, then designed, built and released it as the developer.
            </p>
            <AwardDetails award={project.award} />
            <div className="tag-list" aria-label={`${project.title} stack`}>
              {project.tools.map(tool => <ToolChip key={tool} name={tool} />)}
            </div>
            <div className="hero-actions">
              <NavTo to={`/works/${project.id}`} className="button-link button-link--primary">
                Read the case study <IconArrowUpRight size={14} />
              </NavTo>
            </div>
          </div>
          <figure className="award-hero">
            <img
              src="/assets/amigos-translate-hero.webp"
              alt="Amigos Translate: staff web app jobs page beside the interpreter phone app showing a job offer"
              width="2400" height="1350" loading="lazy" decoding="async"
            />
          </figure>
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
                  <span className="hero-role-main">Product engineer in Hobart. I work out what the business needs, then build it.</span>
                  <span className="hero-role-sub">Studying a Master of Information Technology and Systems at the University of Tasmania.</span>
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
              <p className="lede">I take a business problem from first conversation to shipped software, end to end.</p>
              <div className="who-col">
                <p>I start by helping you define the vision and scope, then the MVP: system design, functional requirements, features and modules. From there I go page by page, screen by screen, to get the UX and UI right, then test, check and ship. I do all of it myself, with agentic AI engineering.</p>
                <p>In Hobart I delivered Amigos Translate for Amigos Interpreters &amp; Translators: a staff web platform and an interpreter mobile app, live with real users, replacing their legacy system and paper-based processes.</p>
              </div>
              <div className="who-col">
                <p>I spent three years as a business analyst and product owner at an insurer, a health-tech company and a service marketplace. That is still how I start every project: with the people and the problem, before any code.</p>
                <p>I finish a Master of Information Technology and Systems at the University of Tasmania in May 2027, and I'm taking on projects with Tasmanian businesses now. If part of your business still runs on email, paper or spreadsheets, <NavTo to="/about" className="text-link">let's talk</NavTo>.</p>
              </div>
            </div>
            <div className="who-side">
              {achievements.length > 0 && (
                <div className="who-block">
                  <h3 className="meta-label">Recognition</h3>
                  <div className="proof-list" role="list" aria-label="Selected recognition">
                    {achievements.map(achievement => (
                      <div className="proof-item" role="listitem" key={achievement.title}>
                        <IconTrophy size={18} className="proof-icon" />
                        <div>
                          <p className="proof-award">{achievement.award}</p>
                          <p className="proof-meta">{achievement.date ? `${achievement.title} · ${achievement.date}` : achievement.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="content-section content-section--surface" aria-labelledby="services-heading">
        <div className="page-shell">
          <div className="section-head">
            <h2 id="services-heading">What I <em>offer</em></h2>
            <p>Three ways to work with me. Most projects use all three, in this order.</p>
          </div>
          <div className="skill-index services-list">
            {SERVICES.map(service => (
              <article className="skill-group services-item" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul>
                  {service.items.map(item => <li key={item}>{item}</li>)}
                </ul>
                <p className="services-proof">{service.proof}</p>
              </article>
            ))}
          </div>
          <p className="services-close">Not sure which one you need? <NavTo to="/about" className="text-link">Let&rsquo;s talk</NavTo>.</p>
        </div>
      </section>

      <HowIWorkSection />

      <section className="content-section" aria-labelledby="selected-work-heading">
        <div className="page-shell">
          <div className="section-head section-head--split">
            <h2 id="selected-work-heading">More <em>projects</em></h2>
            <p>A live SaaS for Thai massage shops and an AI review workflow for a utility.</p>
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
        <section className="content-section content-section--surface" aria-labelledby="build-notes-heading">
          <div className="page-shell">
            <div className="section-head section-head--split">
              <h2 id="build-notes-heading">Build <em>notes</em></h2>
              <p>Short write-ups from products I have built: shipping a feature, working with AI tools, and system architecture.</p>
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

const SERVICES = [
  {
    title: 'Discovery and scoping',
    desc: 'I find out what the problem really is before anyone pays for software.',
    items: ['Interviews and workshops with owners, staff and users', 'Maps of how the work runs today and how it should run', 'Requirements, MVP scope and priorities'],
    proof: '20+ Design Thinking workshops for organisations including SCG, PTT EP and Central Group.',
  },
  {
    title: 'Web and mobile builds',
    desc: 'I design and build the whole system, then ship it.',
    items: ['Data model, backend services and third-party integrations', 'Staff web platforms and mobile apps', 'Testing, release and user acceptance'],
    proof: 'Amigos Translate, a staff web platform and interpreter app, live in Hobart.',
  },
  {
    title: 'Replacing legacy systems and paper',
    desc: 'I turn work that runs on email, paper and spreadsheets into one connected system.',
    items: ['Automated workflows such as job matching, compliance checks and pay calculation', 'Email workflows that keep staff and customers informed', 'Screen-by-screen UX improvements based on real use'],
    proof: 'Winner, University of Tasmania Outstanding ICT Individual Project (Business Process Improvement).',
  },
];

const TOOLKIT = ['React', 'TypeScript', 'Node.js', 'Next.js', 'React Native', 'PostgreSQL', 'Prisma', 'Supabase', 'SQL', 'AWS', 'GitHub', 'Playwright', 'Claude Code', 'Jira', 'Confluence', 'Figma', 'Miro'];

function HowIWorkSection() {
  const steps = window.PROCESS_STEPS || [];

  return (
    <section className="content-section content-section--surface" aria-labelledby="how-i-work-heading">
      <div className="page-shell">
        <div className="section-head section-head--split">
          <h2 id="how-i-work-heading">How I <em>work</em></h2>
          <p>I start with the workflow as it runs today and finish with software that users have tested.</p>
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

        <div className="toolkit-line">
          <h3 className="meta-label">Toolkit</h3>
          <div className="tag-list tag-list--toolkit">
            {TOOLKIT.map(tool => <ToolChip key={tool} name={tool} size={20} />)}
          </div>
        </div>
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
