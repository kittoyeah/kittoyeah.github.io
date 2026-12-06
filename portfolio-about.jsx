// ── About Page ─────────────────────────────────
function AboutPage() {
  const processRail = window.PROCESS_STEPS || [];
  const expertiseGroups = [
    ['Discovery and alignment', ['Design Thinking tools and workshop facilitation', 'User-centred design (UX)', 'Business process improvement', 'Diagrams and blueprints', 'Stakeholder management']],
    ['Shape and validate', ['Requirements engineering: elicitation, analysis, specification and validation', 'User stories and acceptance criteria', 'Rapid prototyping and MVP release']],
    ['Delivery', ['Facilitating user acceptance testing (UAT)', 'User onboarding and manual documentation']],
    ['Agentic development', ['End-to-end product delivery, from discovery to production', 'Spec-driven development: plan, task spec, implement, test', 'Subagent orchestration and scoped delegation', 'Context engineering and prompt design', 'Guardrails and constraint design', 'Output verification and review loops', 'AI coding agents: Claude Code and Codex']],
    ['AI engineering (learning)', ['Interface design for AI-powered products and services', 'Multi-agent architecture and deterministic orchestration', 'RAG, source grounding and citations', 'Structured outputs and schema design', 'Human-in-the-loop review design', 'Evals and guardrails', 'AWS Bedrock and Azure AI', 'LangChain and LangGraph']],
  ];
  return (
    <div className="about-page">
      <section className="about-hero content-section" aria-labelledby="about-heading">
        <div className="page-shell">
          <FadeIn>
            <div className="about-hero-grid">
              <div className="about-hero-copy">
                <h1 id="about-heading">About</h1>
                <p className="lede about-lede">
                  I'm a product engineer: part analyst, part developer. I start with the people closest to a process, then build what they need.
                </p>
                <div className="about-hero-prose">
                  <p>
                    I map the current workflow, find the constraints, and write requirements a delivery team can build from: data models, user stories, acceptance criteria and functional specifications. I have run more than 20 Design Thinking workshops with large Thai organisations, and worked across insurance, health technology, marketplaces and service operations.
                  </p>
                  <p>
                    Then I build it myself: the data model, the backend, and the web and mobile apps. I stay through testing until the people using it say it works. Right now I'm doing that at Amigos Interpreters &amp; Translators in Hobart, as their Business Systems Analyst and Developer.
                  </p>
                </div>
              </div>
              <div className="about-portrait card-media">
                <img src="/profile.jpg" alt="Portrait of Kittichod Thiraphadungphong" width="640" height="800" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="content-section content-section--surface" aria-labelledby="about-process-heading">
        <div className="page-shell">
          <div className="section-head section-head--split">
            <h2 id="about-process-heading">How <em>I work</em></h2>
            <p>Five steps, from discovery to delivery.</p>
          </div>
          <ol className="work-steps about-steps">
            {processRail.map((step, index) => (
              <li className="work-step" key={step.title}>
                <span className="display-numeral process-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="content-section" aria-labelledby="expertise-heading">
        <div className="page-shell">
          <div className="section-head section-head--split">
            <h2 id="expertise-heading">Specialise <em>in</em></h2>
            <p>What I do across discovery, delivery and AI-assisted product work. The AI engineering group is what I am learning now.</p>
          </div>
          <div className="skill-index">
            {expertiseGroups.map(([title, skills]) => (
              <article className="skill-group" key={title}>
                <h3>{title}</h3>
                <ul>
                  {skills.map(skill => <li key={skill}><ToolText text={skill} /></li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section--surface" aria-labelledby="career-heading">
        <div className="page-shell">
          <div className="section-head section-head--split">
            <h2 id="career-heading">Career <em>path</em></h2>
            <div className="career-head-aside">
              <p>From business analyst in Thailand to product engineer in Tasmania.</p>
              <div className="resume-actions">
                <a className="button-link button-link--primary" href="/assets/chris-kittichod-resume.pdf">Resume in PDF <IconArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
          <div className="cv-list">
            <ExperienceRow
              current
              company="Amigos Interpreters & Translators"
              role="Business Systems Analyst and Developer"
              period="July 2026–Present"
              desc="Building a staff web platform and an interpreter mobile app for a Hobart interpreting business. They replace email and paper processes with connected job matching, compliance, completion and payment workflows."
              details={[
                'Map current processes with the owner and interpreters, then validate requirements and set scope.',
                'Design interpreter matching, sequential job offers, compliance monitoring, digital job completion and automated pay calculation.',
                'Own delivery from discovery and architecture through testing and iteration.',
                'Build relational data models, backend services, staff web and mobile interfaces, email workflows and third-party API integrations with agentic, specification-driven development.',
              ]}
              tech="Next.js, React, React Native, TypeScript, Supabase Auth, PostgreSQL, Vercel, Expo"
            />
            <ExperienceRow
              company="SabaiHub"
              role="Founder & Product Developer"
              period="Dec 2025–June 2026"
              desc="Built and launched a SaaS platform for Thai massage businesses in Australia. Shops use it live for appointments, staff operations and business management."
              details={[
                'Shipped the first production release within three months and onboarded active users.',
                'Led delivery from discovery and requirements to deployment.',
                'Turned real shop workflows into the architecture, data model and modules.',
                'Fixed issues and improved reliability from production feedback.',
                'Used AI-assisted, specification-driven development and kept product and technical ownership.',
              ]}
            />
            <ExperienceRow
              company="Allianz (Thailand) (Life & Health Insurance)"
              role="IT Business Analyst"
              period="Feb 2023–Dec 2023"
              desc="Worked with the Product Owner, a development team and business users on a tablet application and other services for insurance agents and the agent support team."
              details={[
                'Wrote functional specifications and user stories for the tablet application and related services.',
                'Interviewed stakeholders and users, then ran Design Thinking workshops across business units to define personas, problem statements and solution directions.',
                'Worked with designers, business users and delivery teams to refine scope, shape interfaces and support usability testing and UAT.',
              ]}
            />
            <ExperienceRow
              company="Ever Medical Technologies"
              role="Product Owner"
              period="Apr 2022–Nov 2022"
              desc="Health-tech start-up building a hospital information system (HIS) with a leading medical school in Thailand."
              details={[
                'Owned an outpatient module from discovery to delivery in a cross-functional Scrum team.',
                'Worked with hospital executives and medical stakeholders to set scope and priorities.',
                'Turned as-is and to-be workflows and journey maps into requirements and MVP scope.',
                'Prioritised the backlog with design, engineering and medical experts, balancing usability, performance and timelines.',
              ]}
            />
            <ExperienceRow
              company="Seekster"
              role="IT Business Analyst"
              period="Oct 2020–Mar 2022"
              desc="Thai start-up connecting users with trusted service providers for home and office tasks such as cleaning and maintenance."
              details={[
                'Analysed business and user requirements to shape workflows, feature scope and roadmap inputs for the MVP.',
                'Interviewed end users and stakeholders and turned their pain points into product requirements.',
                'Checked feasibility with product design, engineering and the CTO.',
              ]}
            />
            <ExperienceRow
              company="Freelance"
              role="Design Thinking Facilitator"
              period="May 2019–Dec 2023"
              details={[
                'Led 20+ Design Thinking workshops for operational and managerial teams at major Thai corporations and government agencies, including SCG, PTT EP and Central Group.',
                'Used journey mapping, empathy mapping and structured facilitation to frame problems and align stakeholders.',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="content-section" aria-labelledby="education-heading">
        <div className="page-shell about-split">
          <h2 id="education-heading">Education</h2>
          <div className="cv-list cv-list--compact">
            <ExperienceRow logo={<img src="/assets/utas-logo.svg" alt="" width="130" height="27" loading="lazy" />} company="University of Tasmania" role="Master of Information Technology and Systems" period="2025–May 2027" desc="Hobart, Tasmania. Studying systems, data, prototyping and AI workflows." />
            <ExperienceRow logo={<img src="/assets/thammasat-logo.png" alt="" width="100" height="100" loading="lazy" />} company="Thammasat University" role="Bachelor of Political Science, Politics & Government" period="2015–2019" desc="Bangkok, Thailand." />
          </div>
        </div>
      </section>

      <section className="content-section about-community" aria-labelledby="memberships-heading">
        <div className="page-shell about-split">
          <h2 id="memberships-heading">Community</h2>
          <ul className="membership-list">
            <li className="membership">
              <span className="membership-logo"><img src="/assets/iiba-logo.png" alt="IIBA" width="110" height="44" loading="lazy" /></span>
              <div><h3>IIBA</h3><p>International Institute of Business Analysis</p></div>
            </li>
            <li className="membership">
              <span className="membership-logo"><img src="/assets/pmi-tasmania-logo.avif" alt="PMI Tasmania" width="130" height="44" loading="lazy" /></span>
              <div><h3>PMI Tasmania</h3><p>Project Management Institute, Tasmanian Chapter</p></div>
            </li>
          </ul>
        </div>
      </section>

      <section className="about-contact" aria-labelledby="contact-heading">
        <div className="page-shell about-contact-grid">
          <div className="about-contact-copy">
            <h2 id="contact-heading">Let's <em>talk</em>.</h2>
            <p className="about-contact-lede">I take on projects with Tasmanian businesses: discovery and scoping, web and mobile builds, and replacing legacy systems and paper processes. Tell me what is slowing your team down.</p>
            <div className="contact-links">
              <ContactLink label="Call 0466 962 259" href="tel:0466962259" />
              <ContactLink label="LinkedIn profile" href="https://www.linkedin.com/in/chris-thiraphadungphong-264415162/" external />
            </div>
          </div>
          <div className="contact-form-wrap"><ContactForm /></div>
        </div>
      </section>
    </div>
  );
}

function ContactLink({ label, href, external }) {
  return (
    <a className="contact-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <span>{label}</span><IconExternalLink size={13} />
    </a>
  );
}

function ContactForm() {
  const [errors, setErrors] = React.useState({});
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = values => {
    const next = {};
    if (!values.name) next.name = 'Enter your name.';
    if (!values.email) next.email = 'Enter your email address.';
    else if (!emailPattern.test(values.email)) next.email = 'Enter a valid email address, for example name@example.com.';
    if (!values.message) next.message = 'Write a short message.';
    return next;
  };

  const handleSubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
    };
    const next = validate(values);
    setErrors(next);
    const firstInvalid = ['name', 'email', 'message'].find(key => next[key]);
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio Enquiry from ${values.name}`);
    window.location.href = `mailto:chris.kittichod@gmail.com?subject=${subject}&body=${encodeURIComponent(values.message)}%0A%0AFrom: ${encodeURIComponent(values.email)}`;
  };

  const clearError = key => {
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <FormField id="name" label="Name" type="text" placeholder="Chris Kittichod" autoComplete="name" error={errors.name} onInput={() => clearError('name')} required />
      <FormField id="email" label="Email" type="email" placeholder="name@example.com" autoComplete="email" spellCheck={false} error={errors.email} onInput={() => clearError('email')} required />
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea className="form-control" id="message" name="message" rows="5" placeholder="What are you working on?" aria-invalid={errors.message ? 'true' : undefined} aria-describedby={errors.message ? 'message-error' : undefined} onInput={() => clearError('message')} required />
        {errors.message && <p className="form-error" id="message-error" role="alert">{errors.message}</p>}
      </div>
      <button className="button-link button-link--primary" type="submit">Send message</button>
    </form>
  );
}

function FormField({ id, label, type, placeholder, autoComplete, spellCheck, required, error, onInput }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input className="form-control" id={id} name={id} type={type} placeholder={placeholder} autoComplete={autoComplete} spellCheck={spellCheck} required={required} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${id}-error` : undefined} onInput={onInput} />
      {error && <p className="form-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

window.AboutPage = AboutPage;
