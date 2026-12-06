// ── Portfolio data ──────────────────────────────────────────────
window.PROCESS_STEPS = [
  {
    title: "Discover",
    copy: "Learn who uses the system, the business context, the constraints, and how the work runs today."
  },
  {
    title: "Align",
    copy: "Agree the problem with stakeholders before choosing a solution."
  },
  {
    title: "Shape",
    copy: "Write the data model, user stories, acceptance criteria and MVP scope, and set priorities."
  },
  {
    title: "Validate",
    copy: "Test assumptions, support UAT, and check what shipped against the requirements."
  },
  {
    title: "Deliver",
    copy: "Build from written specifications with AI assistance, then collect feedback and improve."
  }
];

window.PROJECTS = [
  {
    id: "amigo",
    title: "Amigos Translate",
    desc: "A staff web platform and interpreter mobile app for a Hobart interpreting business. It replaces email and paper with one workflow for dispatch, interpreter matching, compliance, job completion and pay approval. Winner of the University of Tasmania Outstanding ICT Individual Project award.",
    role: "Business Systems Analyst and Developer",
    tags: ["Software Engineering", "Next.js", "React Native", "TypeScript", "PostgreSQL", "Business Process Improvement"],
    tools: ["Next.js", "React", "React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    toolsLabel: "Stack",
    image: "assets/amigo-thumbnail.png",
    year: "2026",
    badge: "UTAS Outstanding ICT Individual Project",
    award: {
      name: "Outstanding ICT Individual Project – Business Process Improvement",
      project: "Digital Transformation Project for Amigos Translate",
      institution: "University of Tasmania",
      sponsor: "Sportstech Tasmania",
      photos: [
        {
          src: "assets/utas-award-presentation.jpg",
          alt: "Projected slide at the University of Tasmania ceremony reading Outstanding ICT Individual Project, Business Process Improvement, presented to Chris Thiraphadungphong, proudly sponsored by Sportstech Tasmania. Presenters stand beside a table of trophies.",
          caption: "The award slide at the ceremony: presented to Chris Thiraphadungphong."
        },
        {
          src: "assets/utas-award-finalists.jpg",
          alt: "Projected slide listing the finalists for Outstanding ICT Individual Project, Business Process Improvement. Digital Transformation Project for Amigos Translate by Chris Thiraphadungphong is listed first, with Sportstech Tasmania named as sponsor.",
          caption: "The finalists slide, listing Digital Transformation Project for Amigos Translate."
        }
      ]
    },
    summary: {
      what: "A staff web platform and interpreter mobile app for a Hobart interpreting business. Both follow a job from dispatch and interpreter matching through completion, compliance and pay.",
      did: "Ran the project from discovery as business analyst to product owner and developer, working directly with the owner and the interpreters.",
      result: "Won the University of Tasmania Outstanding ICT Individual Project award for Business Process Improvement. The owner has approved the MVP, which is being built and checked against the real workflow."
    },
    beforeAfter: {
      before: [
        "Job dispatch handled over email",
        "Interpreter responses tracked informally",
        "Job completion recorded on paper",
        "Compliance checked manually, case by case",
        "Pay approval assembled by hand from scattered records"
      ],
      after: [
        "Job dispatch and interpreter matching in one platform",
        "Interpreter responses tracked in the system",
        "Job completion recorded on a mobile app in the field",
        "Compliance status visible against each interpreter and job",
        "Pay approval traceable from job to payment"
      ]
    },
    overview: [
      "Amigos Translate is the digital transformation project I delivered for Amigos Interpreters & Translators, a Hobart interpreting business. Its dispatch and completion work ran across email, desktop tools and paper.",
      "I started as the business analyst and mapped the workflow with the owner and the interpreters. I stayed on as product owner and developer, so the same person who defined the requirements also built, tested and released them. There is no handoff where intent gets lost.",
      "The University of Tasmania gave the project its Outstanding ICT Individual Project award for Business Process Improvement, sponsored by Sportstech Tasmania."
    ],
    problemQuote: "Dispatching a job and getting it paid should not depend on checking an inbox, a spreadsheet, and a stack of paper.",
    quoteSupportingOutside: true,
    problemStatement: [
      "Job dispatch, interpreter responses, job completion, compliance checks and pay approval each lived in a different place: email threads, desktop tools or paper.",
      "Coordination was manual and slow. Staff could not easily see compliance status or trace a job from dispatch to pay."
    ],
    goals: [
      "Replace email and paper dispatch with one shared workflow",
      "Match interpreters to jobs using eligibility and compliance rules",
      "Let interpreters complete jobs on a mobile app in the field",
      "Give the owner a traceable path from job to pay approval",
      "Limit the MVP to the core job workflow, not the whole business"
    ],
    solution: [
      "The MVP covers the core job workflow: dispatch a job, match it to an eligible interpreter, complete it, track compliance and approve pay.",
      "The product splits by where the work happens. Staff use a desktop web app for dispatch and oversight. Interpreters use a mobile app to respond to jobs and complete them in the field."
    ],
    keyDeliverables: [
      "One shared workflow for job dispatch through to completion",
      "Interpreter matching against eligibility and compliance rules",
      "Sequential job offers to interpreters",
      "Compliance status shown per interpreter and job",
      "Job completion on mobile: actual times, a note and a signature",
      "Automatic pay calculation, with an immutable pay record created on approval",
      "Email workflows and third-party API integrations",
      "Access limited by role"
    ],
    myContribution: [
      "I own the project end to end, from discovery and process analysis to design, build, testing and iteration.",
      "My business analysis and product ownership background shapes how I build. I write requirements as user stories with acceptance criteria and carry each criterion through to a test, so I can check what shipped against what the owner agreed."
    ],
    workPhases: [
      {
        phase: "Discover (analyst)",
        detail: "Mapped the current workflow with the owner and interpreters: dispatch, interpreter response, job completion, compliance checks and pay approval."
      },
      {
        phase: "Define (analyst, product owner)",
        detail: "Gathered and validated requirements, defined the future workflow, and agreed the MVP scope and priorities with the owner."
      },
      {
        phase: "Design (analyst, developer)",
        detail: "Designed the relational data model and role boundaries. Decided to build a staff desktop web app and a separate interpreter mobile app."
      },
      {
        phase: "Build (developer)",
        detail: "Built the backend services, staff web interface, interpreter mobile app, email workflows and third-party API integrations. Used AI-assisted, specification-driven development and reviewed every change against its specification."
      },
      {
        phase: "Validate (product owner)",
        detail: "The business owner approved the MVP. It is being built out and checked against the real dispatch, completion and pay workflow."
      }
    ],
    timeline: [
      {
        stage: "Discovery",
        hats: ["Analyst"],
        copy: "Talked with the owner and interpreters to map how a job moves from request to payment, and where email and paper get in the way."
      },
      {
        stage: "Tickets and backlog",
        hats: ["Analyst", "Product owner"],
        copy: "Split the workflow into user stories with written acceptance criteria. Tracked them as Linear tickets (AMI ids) and prioritised the backlog so the first release covers dispatch through to pay approval."
      },
      {
        stage: "Design",
        hats: ["Analyst", "Developer"],
        copy: "Relational data model, role-based access, and the split between the staff web app and the interpreter mobile app."
      },
      {
        stage: "Build",
        hats: ["Developer"],
        copy: "Backend services, web and mobile interfaces, email workflows and integrations, built against the written specification."
      },
      {
        stage: "CI",
        hats: ["Developer"],
        copy: "GitHub CI runs four required checks. A change cannot merge to staging until they pass."
      },
      {
        stage: "Release",
        hats: ["Developer", "Product owner"],
        copy: "Merged work lands on staging first. The web platform deploys on Vercel and the mobile app is built with Expo. Work moves to production after UAT, and the person who owns the requirements makes the release decision."
      },
      {
        stage: "UAT",
        hats: ["Analyst", "Product owner"],
        copy: "The owner and interpreters check staging against the real workflow before release to production. Their feedback goes back into the Linear backlog."
      }
    ],
    modules: [
      { name: "Staff Desktop Web App", wide: true, bullets: ["Job dispatch and oversight", "Interpreter matching against eligibility rules", "Pay approval and voucher review"] },
      { name: "Interpreter Mobile App", bullets: ["Job offers and responses", "Mobile job completion", "Compliance document status"] },
      { name: "Matching & Eligibility", bullets: ["Rules-based interpreter matching", "Eligibility and compliance checks before assignment"] },
      { name: "Compliance Tracking", bullets: ["Compliance status shown per interpreter", "Tracked against each job"] },
      { name: "Voucher & Pay Approval", bullets: ["Staff review actual times and travel before approving", "Calculated pay shown before staff commit it", "Approved pay cannot be changed afterwards"] },
      { name: "Privacy Boundaries", wide: true, bullets: ["Access limited by role", "Each role sees only the client and job information it needs"] }
    ],
    gallery: {
      dir: "assets/amigo-screens/",
      items: [
        { file: "05-voucher-pay-calculation.png", title: "Voucher and pay approval", alt: "Amigos Translate completed-job voucher showing pay calculation, after-hours loading, amount payable and an Approve voucher button", caption: "Voucher review: pay is calculated and shown before staff approve it" },
        { file: "04-find-interpreters.png", title: "Interpreter matching", alt: "Amigos Translate matching window listing eligible interpreters for a Spanish booking, closest first", caption: "Matching: eligible interpreters for a booking, closest first" },
        { file: "01-jobs-board.png", title: "Jobs board", alt: "Amigos Translate jobs board listing completed, offering and open jobs with the assigned interpreter", caption: "Jobs board: every booking and its status in one place" },
        { file: "02-job-detail.png", title: "Job detail", alt: "Amigos Translate booking detail with client, location, NAATI level and references", caption: "Booking detail: client, location and required accreditation" },
        { file: "06-interpreters.png", title: "Interpreters", alt: "Amigos Translate interpreter list with status, languages and suburbs across Tasmania", caption: "Interpreters: status, languages and location across Tasmania" }
      ]
    },
    skillsDemonstrated: [
      "Full-stack TypeScript",
      "Web and mobile delivery",
      "Relational data modelling",
      "Role-based access design",
      "Requirements and acceptance criteria",
      "MVP scoping",
      "Workflow mapping",
      "Specification-driven development",
      "Working directly with a business owner"
    ],
    challengeApproachPairs: [
      {
        challenge: "Work was spread across email, desktop tools and paper, so no single place showed a job's status.",
        approach: "Mapped dispatch, interpreter response, completion, compliance and pay as one workflow before defining any feature."
      },
      {
        challenge: "The business runs more than one workflow, and rebuilding all of it at once was not realistic.",
        approach: "Limited the MVP to dispatch through to pay approval and left other processes for later."
      },
      {
        challenge: "Matching has to respect eligibility and compliance rules as well as availability.",
        approach: "Built the compliance checks into the assignment step instead of leaving them as a separate manual check."
      },
      {
        challenge: "Staff work at a desk and interpreters work in the field.",
        approach: "Built a desktop web app for staff and a mobile app for interpreters."
      },
      {
        challenge: "Pay has to be reviewable and trusted, not recalculated from memory.",
        approach: "Staff see the calculated pay before committing. Approval stores an immutable record, and the system rejects edits after approval."
      }
    ],
    outcomes: [
      "Award: the University of Tasmania gave the project Outstanding ICT Individual Project for Business Process Improvement, sponsored by Sportstech Tasmania.",
      "Owner approval: the business owner approved the MVP scope. It is being built out and checked against the real dispatch, completion and pay workflow.",
      "By design, a job follows one traceable path from dispatch to pay approval. Compliance status shows against each job and interpreter instead of being checked by hand."
    ],
    nextStage: [
      "The owner has approved the MVP. It is being built and checked against the business's real dispatch, completion and pay workflow."
    ]
  },
  {
    id: "sabaihub",
    title: "SabaiHub",
    desc: "A live operations platform for Thai massage businesses in Australia. Bookings, staff, customer records and reporting in one place.",
    role: "Founder & Product Developer",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Prisma"],
    tools: ["Next.js", "React", "TypeScript", "Prisma", "Supabase", "PostgreSQL", "Vercel", "Tailwind CSS"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2025",
    badge: "Live in Production",
    prototypeUrl: "https://sabaihub.com.au/",
    prototypeWalkthrough: {
      youtubeId: "EmhIAHmPn38",
      description: "A short walkthrough of the SabaiHub product flow, showing how shop operations move from fragmented tools into one working SaaS interface.",
      linkLabel: "Open live product"
    },
    metrics: [
      { value: "2–3", label: "shops live in production" },
      { value: "9", label: "feature modules shipped" },
      { value: "4", label: "roles with scoped access" },
      { value: "61", label: "permissions enforced across the app" }
    ],
    goals: [
      "Put bookings, staff, customers, and reporting in one place",
      "Match the real shop workflow, not a generic calendar",
      "Give each role (owner, manager, receptionist, therapist) only what it needs",
      "Ship a live product, not a prototype"
    ],
    summary: {
      what: "A live operations platform built around the daily work of Thai massage businesses in Australia.",
      did: "I took the product from user research and workflow mapping through requirements, design, development and deployment, then improved it from operator feedback.",
      result: "Shops manage bookings, staff, customers and reporting in one place."
    },
    sectionLabels: {
      myContribution: "How I Worked"
    },
    beforeAfter: {
      before: [
        "Bookings taken over the phone",
        "Rosters kept on paper",
        "Revenue tracked in spreadsheets",
        "Customer info scattered across tools",
        "No visibility into business performance"
      ],
      after: [
        "Bookings managed in one calendar",
        "Staff availability and rosters together",
        "Revenue in one view",
        "Customer records stored in one place",
        "Business dashboard for owners"
      ]
    },
    overview: [
      "SabaiHub helps Thai massage businesses manage the work behind each appointment: customer details, staff availability, services, rosters, payments and reporting.",
      "I designed it for how these shops operate, not as a generic booking calendar. Owners see the whole business. Staff see what their role needs."
    ],
    problemQuote: "Running the shop should not depend on checking several tools, pieces of paper and someone's memory.",
    quoteSupportingOutside: true,
    problemStatement: [
      "Daily operations run across phone calls, paper rosters, spreadsheets, booking tools and chat messages. Each holds only part of the picture.",
      "Staff check several places and enter the same data twice. Appointment changes get missed, and owners assemble business figures by hand."
    ],
    solution: [
      "SabaiHub gives owners and staff one place for bookings, staff availability, customer records and reporting.",
      "Underneath, a role-based system links each shop, user, staff member, service, appointment and permission, and limits what each person can access."
    ],
    keyDeliverables: [
      "Manage appointments and changes from one calendar",
      "Manage staff rosters, shifts and availability",
      "Keep customer and business records together",
      "Limit access by role",
      "Review revenue and activity on one dashboard",
      "Run in production with live shops"
    ],
    myContribution: [
      "I did every stage myself: learning how the shop works, deciding what the first version needed, designing how the parts connect, building the application and improving it from operator feedback.",
      "The work combined Technical BA practice with software development, from stakeholder conversations and MVP scoping to data modelling, testing and deployment."
    ],
    workPhases: [
      {
        phase: "Discover",
        detail: "Spoke with people who know the work of owners, managers, receptionists and therapists. Mapped how phone bookings, paper rosters, spreadsheets and payment processes fit together."
      },
      {
        phase: "Define",
        detail: "Separated daily essentials from future ideas. Defined the MVP around appointments, staff, services, shop setup, roles, permissions, payments and reporting, with user stories and acceptance criteria."
      },
      {
        phase: "Design",
        detail: "Compared generic tools with a shop-specific workflow. Modelled the relationships between shops, users, staff, roles, services, appointments and payments."
      },
      {
        phase: "Prepare",
        detail: "Wrote specifications, implementation tasks, authentication and permission rules, validation patterns and review checks, so AI-assisted development stayed within the agreed product model."
      },
      {
        phase: "Build, Test, Deploy",
        detail: "Built and deployed the application with Next.js, TypeScript, Supabase, PostgreSQL, Prisma and Vercel. Tested key workflows and refined the product from feedback in real use."
      }
    ],
    skillsDemonstrated: [
      "Product discovery",
      "Requirements engineering",
      "Workflow analysis",
      "System design",
      "Data modelling",
      "Role-based access design",
      "AI-assisted software delivery",
      "Specification-driven development",
      "Full-stack product delivery",
      "Production deployment",
      "Testing and iteration with real users"
    ],
    architecture: {
      image: "assets/sabaihub-arch-layers.svg",
      caption: [
        "SabaiHub is one Next.js app, typed end to end. The browser renders role-scoped UI, server actions and API routes handle writes, Prisma handles typed data access, and Supabase provides PostgreSQL and Supabase Auth. The app deploys on Vercel.",
        "Every shop is a tenant. A user belongs to a shop and a role, and the app layer (Prisma) scopes every query by that pairing, so people see only their shop and what their role needs. Tenant isolation lives in the code, not in database row-level security."
      ]
    },
    modules: [
      { name: "Calendar & Appointments", wide: true, bullets: ["Day and staff calendar, vertical or horizontal", "Book, check-in, complete, cancel, no-show", "Walk-ins and time blocks"] },
      { name: "Payments & Payouts", bullets: ["POS: Stripe, HICAPS, cash, manual card", "Refunds", "Staff commission and daily pay"] },
      { name: "Clients", bullets: ["Customer records", "Treatment notes", "Loyalty points"] },
      { name: "Roster & Schedule", bullets: ["Staff availability and shifts", "Rosters", "Time blocks"] },
      { name: "Services & Catalogue", bullets: ["Services and packages", "Vouchers", "Promotions"] },
      { name: "Reports & Dashboard", bullets: ["Daily activity", "Business analytics", "Audit logs"] },
      { name: "Online Booking", bullets: ["Public booking page", "Business profile", "SMS reminders"] },
      { name: "Staff & Access", wide: true, bullets: ["Staff management", "Role-based access: 4 roles", "61 permissions across the app"] },
      { name: "Settings", bullets: ["Shop setup", "Services configuration", "Business profile"] }
    ],
    tradeoffs: [
      { choice: "Supabase and Postgres over Firebase", why: "The data is relational (shops, staff, appointments, payments). Postgres with Prisma gives relational queries and typed access. A document store would have fought the model." },
      { choice: "Prisma schema as the single source of truth", why: "One schema drives the types end to end, so the data model and the code cannot drift. The cost is managing migrations, which is worth it." },
      { choice: "One integrated app over stitching SaaS tools together", why: "The aim was to remove fragmentation. Separate booking, roster and reporting tools would have recreated the shop's existing problem." },
      { choice: "Ship the core loop as an MVP first", why: "Booking, staff, records and reporting had to work together before any extras. I cut scope to reach a live product in the time available." }
    ],
    lessons: [
      "A clean data model up front saved more time than any feature. Getting the shop, role and appointment relationships right made everything after it easier.",
      "AI-assisted development is fast, but only reliable with specs, guardrails and review. I keep ownership of the decisions.",
      "For non-technical operators, the everyday workflows decide whether the product gets used, not the clever features."
    ],
    requirementsSample: {
      title: "Booking change flow: user story and acceptance criteria",
      story: "As a receptionist, I want to reschedule an appointment when a customer or therapist's availability changes, so the calendar, the customer and the assigned therapist stay aligned without re-doing the booking from scratch.",
      acceptanceCriteria: [
        "Given an appointment exists, when it is rescheduled, the new time respects the therapist's availability and shift for that day",
        "When the appointment changes, the calendar updates in real time for all roles who can see it",
        "When the appointment is moved, the customer's record keeps one booking history entry with the change logged, not two bookings",
        "When a reschedule conflicts with an existing booking, the receptionist sees the conflict before confirming and can choose a different slot",
        "Only users with the receptionist role (or higher) can reschedule. A therapist can see the change but cannot move another staff member's appointment"
      ],
      traceNote: "Each acceptance criterion maps to a product rule in the requirements register, then to the appointment and availability tables in the Prisma schema, and to a test case in the workflow test suite.",
      prioritisation: [
        { item: "Calendar & appointments", basis: "Core loop. The shop cannot run without it. Built first." },
        { item: "Roles & permissions", basis: "Data safety across tenants and roles. Needed before any multi-user workflow went live." },
        { item: "Payments (Stripe, HICAPS, cash)", basis: "Revenue path. The foundation shipped with the MVP. Full POS coverage came next." },
        { item: "Loyalty points and vouchers", basis: "Retention features. Deferred until the core loop was stable." },
        { item: "Online booking page", basis: "Customer-facing channel. Built after the in-shop workflows, so the shop worked first." }
      ]
    },
    challenges: [
      "Fitting discovery, design, build, testing and deployment into a 3-month delivery window.",
      "Turning non-technical shop workflows into software requirements and usable features.",
      "Designing for users with varying digital literacy while keeping the system practical for daily use.",
      "Keeping quality up while using AI-assisted development heavily for implementation, debugging and iteration."
    ],
    challengeApproachPairs: [
      {
        challenge: "The shop has many connected needs, and the first release could not solve them all.",
        approach: "Used MVP scoping, release boundaries and acceptance criteria to build first the operations that had to work together."
      },
      {
        challenge: "People describe their work as daily tasks, not software requirements.",
        approach: "Turned those tasks into user journeys, business rules, feature requirements and data relationships, keeping the original context."
      },
      {
        challenge: "The product has to work for people with different levels of digital confidence.",
        approach: "Kept common workflows direct, grouped related information and refined the interface from operator feedback."
      },
      {
        challenge: "AI speeds up development, but a wrong assumption can spread quickly through the product.",
        approach: "Used specifications, guardrails, testing and human review. I kept ownership of requirements, technical decisions and releases."
      }
    ],
    outcomes: [
      "Delivered a live application, not just research, requirements or a prototype.",
      "Connected bookings, staff coordination, customer records and reporting in one product model.",
      "Built a base that real operator feedback can test and improve.",
      "Covered business analysis, product decisions and software development end to end.",
      "Learned that written specifications and review make AI-assisted development more reliable."
    ],
    nextStage: [
      "The next stage is to add an AI business assistant to SabaiHub for Thai massage shops.",
      "Longer term, SabaiHub becomes the base for practical agentic AI: systems that retrieve business information, use tools, call APIs, suggest actions and automate safely inside a real product."
    ],
    plannedImprovements: [
      "AI operations assistant for shop owners",
      "Booking and revenue insights",
      "Customer retention suggestions",
      "Staff performance and roster insights",
      "Policy or FAQ assistant for staff",
      "Automated reporting and weekly business summaries",
      "Human-approved AI actions, such as drafting customer follow-up messages",
      "Audit logs for AI-generated recommendations and actions"
    ]
  },

  {
    id: "connection-copilot",
    title: "Connection Review Copilot",
    desc: "A multi-agent AI architecture for reviewing complex, document-heavy applications. Bounded agents run under deterministic orchestration, and each prepares a source-grounded review for a human to decide on. Built for a utility electricity-connection workflow.",
    role: "Product & AI Architecture",
    tags: ["AWS Bedrock", "Multi-Agent", "RAG", "Next.js"],
    tools: ["AWS Bedrock", "Claude", "AWS Step Functions", "AWS Lambda", "Amazon S3", "Next.js", "TypeScript"],
    image: "assets/connection-copilot-architecture.svg",
    year: "2026",
    badge: "AWS Think Tank 2026 · Prototype",
    summary: {
      what: "A multi-agent AI architecture for reviewing complex applications, built in a 78-hour AWS Think Tank with a team of three.",
      did: "Designed the orchestration and the six-agent pipeline. Set where the deterministic controller ends and the AI begins, defined each agent's input and output contract, and cut an early nine-agent design to six.",
      result: "A production-shaped system on AWS Bedrock: a deterministic orchestrator over six bounded agents, 195+ resources, deployed with infrastructure-as-code. Recognised at the AWS Think Tank."
    },
    overview: "Review-heavy workflows follow the same steps: gather data from several systems, apply dense standards, produce a design and a cost estimate, then decide how to respond. Done by hand, this is slow and hard to trace. This project turns that review into an AI-assisted pipeline with a human in control at every step. The example is utility electricity-connection review, but the pattern suits any document-heavy process bound by standards.",
    metrics: [
      { value: "195+", label: "AWS resources deployed" },
      { value: "6", label: "Bounded agents (from 9)" },
      { value: "78 hrs", label: "Build span, team of 3" },
      { value: "35,881", label: "Bedrock invocations" }
    ],
    problemStatement: "A chatbot does not solve a review workflow. Reviewers need each case summarised before they know what to ask. The information sits in several systems, the standards are dense and a wrong call is expensive. The AI has to prepare the review and never make the decision.",
    solution: "A deterministic orchestrator sits above the AI. It controls the flow and stays auditable. Six bounded agents each own one phase of review: intake, environmental screen, design prep, schematic, cost build-up and standards check. The AI reasons inside each agent, but the orchestrator decides what runs next, never the model. The reviewer should not have to ask first. The system generates a review snapshot when a case is submitted or materially changes, so the review is ready when the reviewer opens the case, with chat for follow-up. Every AI output is advisory, and a human makes the decision.",
    keyDeliverables: [
      "Internal review queue and case workspace showing applicant, site, supply, attachments and history together",
      "Multi-agent pipeline with one bounded agent per review phase, under an orchestrator",
      "Precomputed AI review snapshot, ready when a case is opened",
      "AI copilot for follow-up questions and drafting",
      "Knowledge layer that answers from reference documents with citations (RAG)",
      "Adapter layer that isolates all AWS Bedrock calls, deployed with infrastructure-as-code"
    ],
    engineeringDecisions: [
      "Deterministic orchestration (Step Functions) sits above the AI, so every decision is traceable. The orchestrator decides what runs next, never the model.",
      "Six bounded agents, one per review phase, each with an explicit input and output contract so every step can be tested alone.",
      "Cut a nine-agent first design to six by moving the orchestrator into shared infrastructure and merging overlapping agents. Fewer parts, same coverage.",
      "Each agent splits what the AI reasons about from what stays a deterministic rule. Part of the design is knowing where not to use the model.",
      "One adapter isolates all Bedrock calls. The UI never calls the model, and route handlers never import the AWS SDK directly.",
      "The system generates a review snapshot before the user asks, instead of calling the AI on every page load. This improved the experience and cut cost.",
      "Humans decide approval and compliance. The AI is never trusted with those decisions."
    ],
    challenges: [
      "Making AI trustworthy in a regulated, auditable process where a wrong automated decision is unacceptable",
      "Showing the review up front instead of an empty chatbox",
      "Splitting a messy, multi-system human workflow into bounded agents with clean contracts"
    ],
    approaches: [
      "Chose deterministic orchestration over autonomous agents so every step is traceable",
      "Generated a review snapshot on case submission or change, which also removed AI calls on each page load",
      "Mapped the human process first, then decided where AI helps"
    ],
    outcomes: [
      "A working, production-shaped system on real infrastructure, built in 78 hours by a team of three",
      "Orchestration, agent framework and portal shell are separate from domain configuration, so the pattern transfers to other review workflows",
      "Recognised at the AWS Think Tank, with reusable platform patterns kept for future work"
    ]
  },
  {
    id: "why-i-built-sabaihub",
    type: "article",
    title: "Why I Built SabaiHub",
    desc: "A product discovery story about building an end-to-end SaaS application for Thai massage shops in Australia.",
    tags: ["Article", "Business Analysis", "Product Discovery", "SaaS"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    sectionLabels: {
      overview: "Why This Problem",
      problemStatement: "The Real Problem",
      solution: "How I Approached It",
      challengeApproachPairs: "Challenges + Approaches",
      outcomes: "Outcomes + Lessons",
      nextStage: "What's Next"
    },
    summary: {
      what: "SabaiHub is a live SaaS product for Thai massage shops in Australia. It covers the whole shop workflow, not one booking screen.",
      did: "I used stakeholder mapping, market research, workflow analysis and MVP scoping to turn a business problem in this community into a product roadmap and a working application.",
      result: "It shows my BA and product owner skills reaching past Figma prototypes into shipped software. AI sped up delivery. It did not replace product judgement."
    },
    overview: [
      "When people think of Thai businesses in Australia, they probably think of Pad Thai, green curry, tom yum, or the Thai massage place that somehow finds the exact painful spot they have been ignoring for months.",
      "For me, that world is more than a customer experience. It is a community I have been surrounded by, including people who work in the Thai massage industry.",
      "Being close to it, I kept seeing room for an end-to-end application built for Thai massage shops in Australia, covering the whole workflow, with a roadmap that serves these users over time.",
      "Before AI, this would probably have ended as a Figma prototype: map the workflow, design the screens, explain the opportunity. With AI-assisted development, I could turn that product thinking into a live SaaS application."
    ],
    problemQuote: "The problem was not that massage shops need a booking app. Managing a shop takes attention to detail across many connected parts.",
    quoteSupportingOutside: true,
    problemStatement: [
      "Running a shop involves appointments, staff availability, services, customer records, rosters, payments, commissions, shop settings and daily follow-up. Each gap creates manual work.",
      "Some shops are still partly paper-based. Paper works while the business is small and everyone is in one room, then the limits show. Records are hard to search, rosters are easy to misread, appointment changes get missed, and payments and commissions are recalculated by hand.",
      "Other shops are digital but fragmented. They use one tool for bookings, another for staff, spreadsheets for revenue, chat apps for daily updates, and memory for the rest.",
      "Owners have three options. They can stay with paper, combine two or three apps and fill the gaps by hand, or pay for a dominant platform such as Fresha, which can be expensive and may not suit this market."
    ],
    solution: [
      "I started with stakeholder mapping. I split the shop into the people who keep it running: the owner, manager, receptionist and therapist. Each role sees a different part of the business."
    ],
    stakeholderNeeds: [
      {
        role: "Owner",
        need: "Needs visibility across revenue, staff performance, payments and daily operations, so the business can run without every decision depending on them."
      },
      {
        role: "Manager",
        need: "Needs tools to coordinate appointments, rosters, services and staff availability, and to fix small issues before they reach customers."
      },
      {
        role: "Receptionist",
        need: "Needs speed and clarity when creating bookings, changing appointments and checking customer details, without mistakes in busy hours."
      },
      {
        role: "Therapist",
        need: "Needs to know when they are working, which service they are delivering and the appointment details, without seeing the whole business."
      }
    ],
    solutionFollowup: [
      "Next I looked at the alternatives: paper workflows, spreadsheets, generic booking tools and larger platforms. Each had strengths and left gaps. That framed SabaiHub as an end-to-end workflow problem, not a single-feature product.",
      "I then mapped the workflow, found the gaps and defined the MVP around the minimum connected operations: appointments, calendar, staff, services, shop setup, roles, permissions, and the foundation for payments and reporting."
    ],
    challengeApproachPairs: [
      {
        challenge: "The business looks simple from the outside: someone books, someone works, someone pays.",
        approach: "Mapped the hidden workflow: staff availability, service duration, customer records, shop setup, permissions, payment models and reporting needs."
      },
      {
        challenge: "Different roles need different levels of visibility and control.",
        approach: "Used stakeholder mapping to separate owner, manager, receptionist and therapist needs before defining modules and access."
      },
      {
        challenge: "The product could easily become a pile of unrelated features.",
        approach: "Used MVP scoping and a roadmap to keep the first version on connected operations and leave later shop-specific features for later."
      }
    ],
    outcomes: [
      "SabaiHub became a live product built around the connected shop workflow, not a generic booking app.",
      "The biggest shift was going past prototypes. AI-assisted development let me move from Figma-level product thinking to working software.",
      "AI does not replace product judgement. It needs clear requirements, scoped workflows, architecture boundaries, testing and human review."
    ],
    outcomeLayout: "horizontal",
    nextStage: [
      "This first article covers why SabaiHub exists and how I framed the problem.",
      "The next article covers how the business workflow became SaaS architecture: the modules, data model, system boundaries and technical decisions."
    ]
  },
  {
    id: "workflow-to-saas-architecture",
    type: "article",
    title: "From Business Workflow to SaaS Architecture",
    desc: "How I turned massage-shop operations into SabaiHub's product modules, data entities, permissions and full-stack system boundaries.",
    tags: ["Article", "System Design", "Software Architecture", "Business Analysis"],
    toolsLabel: "Stack Used",
    tools: ["Next.js", "React", "TypeScript", "Prisma", "Supabase", "PostgreSQL", "Vercel"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    sectionLabels: {
      overview: "The Bridge",
      problemStatement: "Architecture Started With Workflow",
      solution: "Translation Map",
      keyDeliverables: "Architecture Moves",
      engineeringDecisions: "Technical Decisions",
      challengeApproachPairs: "Challenges + Approaches",
      outcomes: "What This Proves",
      nextStage: "What's Next"
    },
    summary: {
      what: "This article explains how SabaiHub went from business workflow analysis to a multi-tenant SaaS architecture.",
      did: "I turned shop operations into entities, modules, page flows, role boundaries, Server Actions, validation and database relationships.",
      result: "The framework choice matters less than the model. Tenants, shops, users, staff assignments, roles, services, appointments and permissions all map back to real operating needs."
    },
    overview: [
      "The first SabaiHub article explained why the product exists. This one covers how a business workflow became software architecture.",
      "The architecture did not start with Next.js, Prisma or Supabase. It started with the shop workflow: who uses the system, what they need to do, what data belongs together, and where access must be controlled.",
      "SabaiHub is meant to show that a Technical BA does not stop at writing requirements and can carry them into system structure."
    ],
    problemQuote: "The architecture did not start from framework choices. It started from the workflow, split into users, shops, staff, services, appointments, permissions and operational modules.",
    quoteSupportingOutside: true,
    problemStatement: [
      "A massage shop looks simple until you break the workflow down. A booking is more than a calendar event. It involves a shop, client, therapist, service, duration, time, status, payment path, permission rule and future reporting need.",
      "A staff member is more than a user account. They may belong to one shop or several, have a role in each, appear on the calendar, hold different permissions and follow a payment model.",
      "A business is more than one account. It may have several shop locations, different staff assignments, shared business settings and shop-scoped access rules. The architecture has to separate ownership, location, people and permissions instead of flattening everything into one user table."
    ],
    solution: [
      "I translated business concepts into system concepts. Each workflow question became a design decision: which entity owns this data, which module changes it, who can see it, and which layer enforces the rule."
    ],
    conceptTranslations: [
      {
        concept: "One business can operate multiple shops.",
        architecture: "Tenant and Shop are separate concepts, so the owning business is not confused with a physical location."
      },
      {
        concept: "Staff access depends on where they work.",
        architecture: "User, StaffAssignment, ShopRole, and permissions model who belongs to which shop and what they can do there."
      },
      {
        concept: "A booking touches several business objects.",
        architecture: "Appointment connects shop, client, service, staff, time and status, and later payment and reporting."
      },
      {
        concept: "Different users need different workflow views.",
        architecture: "Calendar, appointment list, dashboard, staff, services and settings pages show different views of the same operational model."
      },
      {
        concept: "Not every product idea belongs in the first release.",
        architecture: "The roadmap marks features as implemented, partial or planned, so the schema supports the direction without implying every screen is finished."
      }
    ],
    solutionFollowup: [
      "This is where BA work becomes engineering work. Stakeholder needs become roles. Workflow steps become pages and modules. Business rules become database relationships, validation, permissions and server-side checks.",
      "AI-assisted development needs the same discipline. AI generates code quickly, but if the model is weak it generates screens that ignore the business. The useful skill is fixing the model before implementation speeds up."
    ],
    keyDeliverables: [
      "Separated tenant, shop, user, staff assignment and role, so ownership, location, identity and access are not one thing.",
      "Organised the product into modules: appointments, calendar, staff, services, shop settings, payments and reporting.",
      "Used shop-scoped permissions, so logging in does not mean being allowed to act inside a shop.",
      "Kept sensitive writes on the server through Server Actions, validation, auth wrappers and Prisma/PostgreSQL.",
      "Marked roadmap status explicitly, so future features such as packages, vouchers, reconciliation and reports are not presented as built."
    ],
    engineeringDecisions: [
      "Used Next.js App Router so routing, server rendering, Server Actions and UI live in one full-stack application.",
      "Used PostgreSQL and Prisma because the data is relational: tenants, shops, users, staff assignments, appointments, services, payments and permissions depend on clear relationships.",
      "Used Supabase Auth for identity, and kept business authorisation in the application through users, shop assignments, roles and permission helpers.",
      "Used TypeScript and Zod-style validation to make boundaries explicit across the UI, server actions, queries and shared contracts.",
      "Used Vercel for deployment, preview builds and environment management.",
      "Used specification-driven development to remove ambiguity before implementation, because I built the product with heavy AI assistance."
    ],
    challengeApproachPairs: [
      {
        challenge: "The business concepts were connected, but they could not all live in one oversized model.",
        approach: "Split the domain into entities and modules that express ownership, location, role, appointment, service and payment separately."
      },
      {
        challenge: "A valid login did not automatically mean a user should access every shop or action.",
        approach: "Separated authentication from authorisation. Identity comes from Supabase Auth. App-level roles and assignments enforce shop access and permissions."
      },
      {
        challenge: "AI-assisted coding can move faster than anyone can understand the architecture.",
        approach: "Used requirements, user stories, acceptance criteria, architecture notes and code review to keep generated work within the intended model."
      },
      {
        challenge: "The architecture works but is not perfect.",
        approach: "Kept the claim modest. SabaiHub shows BA requirements carried into engineering, and some modules still need refactoring and clearer boundaries as the product grows."
      }
    ],
    outcomes: [
      "Business workflows map directly to data entities, modules, permissions and page flows, which makes the architecture easy to explain.",
      "The project shows how BA and product owner work can extend into software structure as well as requirements documents.",
      "The architecture is still evolving. The lesson holds: better systems start from a better breakdown of the workflow."
    ],
    outcomeLayout: "horizontal",
    nextStage: [
      "The next article walks through shipping one feature end to end.",
      "The best candidate is the appointment and calendar module, because it touches workflow, permissions, date and time logic, staff visibility, UI, server queries and testing."
    ]
  },
  {
    id: "technical-architecture-of-sabaihub",
    type: "article",
    title: "The Technical Architecture of SabaiHub",
    desc: "How the SabaiHub technology stack, application layers, module boundaries and deployment fit together.",
    tags: ["Build Note", "Technical Architecture", "System Design"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "SabaiHub is one Next.js application, typed end to end: the browser renders role-scoped UI, server actions and API routes handle writes, Prisma is the typed data-access layer, and Supabase provides PostgreSQL and Supabase Auth. The whole thing deploys on Vercel.",
        "This note explains why one app, one schema and one deployable unit was the right shape for a small multi-tenant product, and where the seams are."
    ],
    "problemQuote": "The hard part of a shop operations platform is not the booking screen. Every shop is many connected parts, and no single model showed how they fit together.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "A Thai massage shop's daily work spans appointments, staff availability, services, customer records, rosters, payments, commissions and reporting. All of it is relational. An appointment belongs to a customer, a therapist and a time slot. A payment belongs to an appointment and an employee.",
        "The product is also multi-tenant. Every shop is a tenant, and every user belongs to a shop and a role. The architecture had to keep tenants' data apart, enforce roles, and stay simple enough for one person to run and deploy."
    ],
    "solution": [
        "The application is a single Next.js app. The browser renders views filtered by the signed-in user's shop and role. Writes go through server actions and API routes. Prisma types every query against one schema. Supabase hosts PostgreSQL and handles auth. Vercel deploys it.",
        "Tenant isolation lives in the code. A user belongs to a shop and a role, and the app layer (Prisma) scopes every query by that pairing, so people see only their shop and what their role needs. I chose application-layer isolation over database row-level security (RLS).",
        "I would defend this trade-off first in a review. RLS is a strong backstop and I use Postgres. But enforcing scope in one typed layer keeps the rules visible in code, testable in the normal test pipeline, and changeable with a deploy instead of a migration.",
        "The data model follows the workflow, not a generic calendar. Shops, users, staff, roles, services, appointments and payments are modelled as relationships, so the calendar is a view over availability and appointments, not a separate store."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "Relational data, and many developers default to Firebase or similar for speed.",
            "approach": "Chose Supabase and Postgres over Firebase because the domain is relational: shops, staff, appointments, payments. Postgres with Prisma gives relational queries and typed access. A document store would have fought the model."
        },
        {
            "challenge": "Keeping the data model and the code from drifting apart as features land quickly.",
            "approach": "Made the Prisma schema the single source of truth. One schema drives the types end to end, so a model change shows up in every query at compile time. The cost is managing migrations, which is worth it."
        },
        {
            "challenge": "Small shops already use scattered SaaS tools, and adding more would recreate the fragmentation the product exists to remove.",
            "approach": "Built one integrated app instead of stitching booking, roster and reporting tools together."
        }
    ],
    "outcomes": [
        "One deployable unit. Schema, queries and UI ship together, which kept iteration fast while the product was live with real shops.",
        "Permissions enforced in one place: 4 roles and 61 permissions applied to every query and view, not just hidden in the UI.",
        "An architecture a reviewer can inspect. The tenancy and role rules are in the app layer, visible in code and covered by the same tests as everything else."
    ],
    "nextStage": [
        "The next step is adding practical agentic AI on top of this model: tool-using agents that retrieve business information and suggest actions, with the same shop-and-role scoping applied to what an agent can see and do."
    ],
    "sectionLabels": {
        "overview": "The Shape of the System",
        "problemStatement": "The Problem",
        "solution": "How It Fits Together",
        "challengeApproachPairs": "Decisions + Trade-offs",
        "outcomes": "What It Gave Us",
        "nextStage": "What's Next"
    }
  },
  {
    id: "shipping-a-feature-through-the-full-sdlc",
    type: "article",
    title: "Shipping a Feature Through the Full SDLC",
    desc: "How one SabaiHub feature went from discovery and requirements through implementation, testing, deployment and iteration.",
    tags: ["Build Note", "SDLC", "Software Delivery"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "Most portfolio sites show a feature as a finished screen. This note shows one as a delivery pipeline: how a reschedule flow in SabaiHub went from a messy shop workflow to a user story, acceptance criteria, a schema change, an implementation, a test and a deployment.",
        "I chose the reschedule flow because it is where a booking system most often fails its users. A reschedule touches the calendar, the therapist's availability, the customer's record and the audit trail at the same time.",
        "I use the chain of user story, acceptance criteria, schema, implementation and test throughout. Each acceptance criterion below maps to a product rule, then to a table in the Prisma schema, then to a test case."
    ],
    "problemQuote": "A reschedule is not a small edit. It changes at least four connected things at once, and they have to stay consistent.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "In the shops I spoke with, a reschedule meant phone calls, sticky notes and someone checking a paper roster. When an appointment moved, the calendar, the customer's expectation and the therapist's availability could end up disagreeing.",
        "The requirement was not 'move a date.' It was to keep the calendar, the customer record and the assigned therapist aligned after a change, without making the receptionist re-do the booking."
    ],
    "solution": [
        "I defined the MVP around the core operations: appointments, calendar, staff, services, shop setup, roles, permissions, and the foundation for payments and reporting. The reschedule flow sat at the centre.",
        "I wrote the user story from the receptionist's seat, since receptionists reschedule dozens of times in a busy shift: 'As a receptionist, I want to reschedule an appointment when a customer or therapist's availability changes, so the calendar, the customer and the assigned therapist stay aligned without re-doing the booking from scratch.'",
        "The acceptance criteria did the real work (the full set is on the SabaiHub case study). The new time respects the therapist's availability. The calendar updates in real time for every role. The customer keeps one booking-history entry with the change logged, not two bookings. Conflicts show before confirmation. Only a receptionist (or higher) can move an appointment for someone else.",
        "Then the flow became concrete: a Prisma schema change (appointment fields plus a change log), a server action that runs the role check and the conflict check before any write, and a workflow test that covers the normal path and the conflict path."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "People describe their work as daily tasks, not software requirements. No one in the shop said 'I need a reschedule endpoint.'",
            "approach": "Turned the daily task into user journeys, business rules and data relationships, keeping the context it came from."
        },
        {
            "challenge": "A reschedule touches the calendar, availability, the customer record and permissions at once. A 'small edit' would have corrupted at least one of them.",
            "approach": "Turned each rule into an acceptance criterion first, so the implementation had a checklist."
        },
        {
            "challenge": "With AI doing much of the implementation, the risk was plausible-looking code that broke the rules in small ways.",
            "approach": "Specified the task with the criteria, constrained the agent with the role and conflict rules, and checked the diff against the criteria before release. I kept ownership of the requirements and the release decision."
        }
    ],
    "outcomes": [
        "The calendar, the customer record and the therapist's view agree after a reschedule.",
        "A requirements chain that holds up in review. Each acceptance criterion traces to a product rule, a schema relationship and a test case.",
        "A template. Every feature on SabaiHub is now specified with the same chain of story, criteria, schema and test."
    ],
    "nextStage": [
        "The next feature will follow the same chain with an AI assistant in the loop. It will propose a reschedule, check the same rules and hold it for human approval."
    ],
    "sectionLabels": {
        "overview": "One Feature, Full Pipeline",
        "problemStatement": "The Real Requirement",
        "solution": "Story to Schema to Test",
        "challengeApproachPairs": "Challenges + Approaches",
        "outcomes": "Outcomes",
        "nextStage": "What's Next"
    }
  },
  {
    id: "multi-tenancy-auth-and-data-ownership",
    type: "article",
    title: "Multi-Tenancy, Auth, and Data Ownership",
    desc: "How SabaiHub separates identity, shop access, roles, permissions, tenant boundaries and data ownership.",
    tags: ["Build Note", "Authentication", "Multi-Tenancy"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "SabaiHub is multi-tenant by design. Every shop is a tenant, every user belongs to a shop and a role, and the product enforces what each person can see and do. This note covers three layers, identity, tenancy and data ownership, and where each boundary lives in the code.",
        "In short: identity comes from Supabase Auth, membership is a shop and user pairing with a role, and the application layer (Prisma) scopes every query by that pairing. Tenant isolation lives in the code, not in database row-level security."
    ],
    "problemQuote": "The privacy question in a multi-tenant shop system is not who can log in. It is what a therapist at shop A can see of shop B, and what a therapist can see of their own shop.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "A naive booking app gives every logged-in user the same view. That fails in two ways: across tenants (shop A's therapist reading shop B's customers) and within a tenant (a therapist seeing the owner's revenue figures).",
        "The business need was specific. The owner needs visibility across revenue, staff performance and daily operations. The manager needs coordination. The receptionist needs speed and clarity. The therapist needs only their own appointments and the relevant context.",
        "So access had to be a matrix, not a login. Four roles, 61 permissions across the application, and every query scoped by the shop and role pairing."
    ],
    "solution": [
        "Identity sits in Supabase Auth. The signed-in user is authenticated once; everything after that is about what that user's shop membership and role allow.",
        "Tenancy is a pairing, not a separate database. A user belongs to a shop and a role. In Prisma, the app layer scopes every query by that pairing, so a therapist's request cannot return rows from another shop. The scope is part of the query, not a filter applied afterwards.",
        "Data ownership follows the same pairing. A therapist sees their roster and appointments. A receptionist sees the shop's calendar but not the owner's revenue analytics. An owner sees the whole business. The 61 permissions are checked on every query and view, not hidden in the UI.",
        "The trade-off is deliberate: tenancy is enforced in the application layer, not with RLS. RLS is a fine backstop and Postgres supports it. But app-layer scoping is visible in code, covered by the normal test pipeline and changed with a deploy. For a product moving this fast, that is worth more than a second layer of defence against a bug the tests already catch.",
        "Adding a tenant is cheap: a shop record and a shop and role pairing for its staff. The scoping applies everywhere without touching shared code."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "Modelling a multi-tenant schema where shops, users, staff, roles, services, appointments and payments relate without leaking data across tenants.",
            "approach": "Made the shop the root of the model. Every entity hangs off a shop, every user off a shop and role pairing, and queries are scoped from that root."
        },
        {
            "challenge": "Enforcing role-based access on every query and view, not just hiding it in the UI.",
            "approach": "Put the enforcement in the typed data-access layer, so scoping is part of every query. The UI cannot show what a query never returns."
        },
        {
            "challenge": "Non-technical operators share devices and accounts: receptionists hand over screens, and therapists check phones between clients.",
            "approach": "Scoped access so handing over a screen never exposes more than the role allows. Kept permissions granular enough that a busy receptionist does not have to work through an owner-level view."
        }
    ],
    "outcomes": [
        "Tenant and role boundaries enforced in one place and exercised by tests, not left to convention.",
        "An access matrix (4 roles, 61 permissions) that matches how the shop works. Each role sees only what its daily work needs.",
        "A cheap path to the next tenant. Adding a shop is configuration, not code."
    ],
    "nextStage": [
        "The same boundaries will limit agentic AI. Any AI assistant that reads business data or suggests actions will use the same shop and role scoping, so an assistant used by a receptionist sees no more than a receptionist can."
    ],
    "sectionLabels": {
        "overview": "Three Layers, One Boundary",
        "problemStatement": "The Access Problem",
        "solution": "Identity, Tenancy, Ownership",
        "challengeApproachPairs": "Challenges + Approaches",
        "outcomes": "Outcomes",
        "nextStage": "What's Next"
    }
  },
  {
    id: "ai-assisted-engineering-workflow",
    type: "article",
    title: "AI-Assisted Engineering Workflow",
    desc: "How specifications, agent context, guardrails, review, testing and release decisions kept AI-assisted development under control.",
    tags: ["Build Note", "AI-Assisted Development", "Engineering Workflow"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "I built SabaiHub with heavy AI assistance. This note covers the workflow that made that reliable: specifications, agent context, guardrails, review, testing and release decisions.",
        "AI sped up delivery. It did not replace product judgement. Before AI, this project would probably have ended as a Figma prototype: map the workflow, design the screens, explain the opportunity. AI-assisted development let me take the product thinking all the way to a live SaaS application. The requirements were still mine."
    ],
    "problemQuote": "An AI coding agent works like a very fast junior engineer with excellent recall. It does well on a specified task and badly when it invents scope.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "Without clear instructions, an agent does something plausible and wrong: adds a feature nobody asked for, assumes a data relationship that does not exist, or skips the role check because the prompt did not mention it.",
        "I was not worried about slow development. I was worried about wrong assumptions spreading through generated code. In a multi-tenant product, one wrong assumption about data scoping is a privacy bug in production."
    ],
    "solution": [
        "Spec-driven development: plan, then task spec, then implement, then test. Every task had a specification derived from the requirements: user stories, acceptance criteria, role rules and the data relationships involved.",
        "I chose the agent's context carefully. It received the relevant parts of the product model: the Prisma schema for the entities it touched, the page flows, the role boundaries and the validation patterns. It never got an open prompt to 'build the shop app.'",
        "I wrote guardrails into each task: the shop and role scoping rules for every query, the rule that an appointment change keeps one history entry, and the conflict checks that must run before a write.",
        "Review was required. I checked each diff against the task spec before accepting it, not just skimmed it. Tests ran in the workflow, and I made the release decisions. It is the same pattern I would use with a fast junior engineer: small tasks, tight specs, review before merge.",
        "Writing the context and prompts took real work. A task that passes first time and one that needs three review rounds usually differ in the specification, not the model."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "AI speeds up development, but a wrong assumption can spread quickly through the product.",
            "approach": "Used specifications, guardrails, testing and human review. I kept ownership of requirements, technical decisions and releases."
        },
        {
            "challenge": "A task described in one sentence gets a creative interpretation. A task described in requirements gets an implementation.",
            "approach": "Wrote each task spec from the acceptance criteria, so the agent checked against a list instead of designing."
        },
        {
            "challenge": "Reviewing generated code without being overwhelmed by it.",
            "approach": "Kept tasks small, reviewed diffs against the criteria and let the test pipeline catch regressions."
        }
    ],
    "outcomes": [
        "A live production product delivered in a short window, with a human owning the requirements, design and release decisions throughout.",
        "A repeatable workflow of plan, task spec, implement, test and review. It works for AI agents and would work for any engineer.",
        "AI-assisted delivery helps a product decision-maker work faster. It does not replace one."
    ],
    "nextStage": [
        "The next stage applies the same discipline to autonomous agents inside the product: scoped tools, human approval on actions and audit logs of everything an agent does."
    ],
    "sectionLabels": {
        "overview": "The Workflow",
        "problemStatement": "The Failure Mode to Avoid",
        "solution": "Spec, Context, Guardrails, Review",
        "challengeApproachPairs": "Challenges + Approaches",
        "outcomes": "Outcomes",
        "nextStage": "What's Next"
    }
  },
  {
    id: "technical-debt-debugging-and-refactoring",
    type: "article",
    title: "Technical Debt, Debugging, and Refactoring Lessons",
    desc: "What became fragile in SabaiHub, how I diagnosed problems, and where focused refactoring beats rewriting.",
    tags: ["Build Note", "Debugging", "Refactoring"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "Shipping a product in a short window with heavy AI assistance creates debt in predictable places. This note covers where SabaiHub got fragile, how I diagnosed problems, and why I think focused refactoring is almost always better than rewriting.",
        "Some SabaiHub modules still need refactoring. The product shows BA requirements carried into engineering, and it also shows the cost of speed: a growing schema, a large set of permissions, and code paths that were built once and hardened by use, not by design."
    ],
    "problemQuote": "Technical debt is not a moral failing. It is a pile of deferred decisions, and the skill is knowing which to pay down and which were right to defer.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "Three kinds of fragility built up. First, schema growth: features landed fast, and each added relationships to the Prisma model. Second, permissions: with 4 roles and 61 permissions, a new query could forget a scope. Third, duplication: similar flows built at different times drift apart.",
        "In a growing multi-tenant product the failures are silent. A missing scope returns data instead of crashing. Debugging means trusting nothing and verifying everything."
    ],
    "solution": [
        "I diagnosed first, every time. Reproduce the failure, isolate the smallest path that triggers it, and fix the source, not the symptom. In a multi-tenant system that often meant asking which scope the query was missing, not what the UI did wrong.",
        "I chose refactoring over rewriting. A rewrite throws away what a working product has learned, including every edge case the live shops have already hit. Refactoring keeps the behaviour and fixes the structure. My rule: rewrite only when the shape is wrong. Refactor when the shape is right and the implementation is messy.",
        "Tests made this possible. Workflow tests covered the core loops, so a refactor could move responsibility from one layer to another and show the behaviour still held. Without tests, I would have left the code alone.",
        "AI assistance sped up both creating the debt and paying it down, with the same guardrails. I specified refactoring tasks against the test suite."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "A query or view missing a role scope fails silently and returns data instead of an error.",
            "approach": "Made scoping part of the query at the data-access layer and covered the boundaries with tests, so a missing scope is a failing test, not a production mystery."
        },
        {
            "challenge": "The product needed to keep moving while the schema grew.",
            "approach": "Treated migrations as routine. Prisma makes the schema the single source of truth, so I reviewed each migration as a product change, not an incident."
        },
        {
            "challenge": "Deciding between rewriting a messy module and refactoring it.",
            "approach": "Refactored when the behaviour and the model were right. Reserved rewriting for shapes that were wrong. The test suite made refactoring safe and rewriting unnecessary."
        }
    ],
    "outcomes": [
        "A product that kept shipping while its structure improved. No big rewrite, and no pause on the roadmap.",
        "A diagnosis habit that carries over: reproduce, isolate, fix the source. The BA side applies the same discipline to workflow problems.",
        "An honest assessment: the business-to-software translation is strong, and some named modules still carry debt that I am paying down on purpose."
    ],
    "nextStage": [
        "I keep paying down debt alongside new features. Each release clears a little, and the tests check the refactors."
    ],
    "sectionLabels": {
        "overview": "Where It Got Fragile",
        "problemStatement": "The Debt in Question",
        "solution": "Diagnose, Refactor, Prove",
        "challengeApproachPairs": "Challenges + Approaches",
        "outcomes": "Outcomes",
        "nextStage": "What's Next"
    }
  },
  {
    id: "what-sabaihub-taught-me-as-an-engineer",
    type: "article",
    title: "What SabaiHub Taught Me as an Engineer",
    desc: "A reflection on delivery strengths, technical gaps, engineering judgement and what I learn next.",
    tags: ["Build Note", "Engineering Growth", "Reflection"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    "overview": [
        "SabaiHub was the first product I built end to end alone: user research, MVP scoping, data model, full-stack implementation, deployment, and iteration on real operator feedback. This note covers what it taught me: where the BA side paid off, what learning engineering by doing gave me, and where my limits are.",
        "This is one progression, not a career switch. Three years of business analysis and product ownership shaped how I built the software, and building the software changed what I can offer as a BA."
    ],
    "problemQuote": "Business analysis and engineering together are the point. I turned a messy shop workflow into requirements and a schema, then built and shipped it myself instead of handing off a spec.",
    "quoteSupportingOutside": true,
    "problemStatement": [
        "Before SabaiHub, my delivery work stopped at the handoff: requirements, user stories, acceptance criteria and UAT, then engineering took over. I could read a schema but had never owned one.",
        "Building a live product closed that gap. The question was not whether I could code. It was whether I could carry a product through every decision with no one to hand it to."
    ],
    "solution": [
        "The BA side paid off first. Stakeholder conversations, workflow mapping and MVP scoping came easily because I had done them for years. The shop's owners, managers, receptionists and therapists were stakeholders before they were users.",
        "I learned engineering by doing it. Deploying a real multi-tenant system taught me what specs cannot: the weight of a migration, the discipline of scoping every query by shop and role, and the difference between a feature that is done and one that someone with limited digital confidence can use.",
        "The lessons are concrete. A clean data model up front saved more time than any feature. AI-assisted development is fast but only reliable with specs, guardrails and review. And the everyday workflows, not the clever features, decide whether the product gets used.",
        "My gaps are clear too. My engineering strengths are breadth and delivery judgement, and I am still learning depth in some areas. AI Engineering is a learning track for me: interface design for AI-powered products, multi-agent architecture, RAG and source grounding, structured outputs, human-in-the-loop review design, evals and guardrails, AWS Bedrock, Azure AI, LangChain and LangGraph."
    ],
    "challengeApproachPairs": [
        {
            "challenge": "Everything depended on me. One person owning research, product and engineering has no one to catch a blind spot.",
            "approach": "Used process in place of a second pair of eyes: specifications, guardrails, tests and review."
        },
        {
            "challenge": "The BA instinct said more discovery. Delivery said ship the core first.",
            "approach": "Cut scope to reach a live product in the time available, then iterated on real operator feedback instead of perfecting the plan."
        },
        {
            "challenge": "Being honest about depth on a portfolio meant to impress.",
            "approach": "Labelled the learning plainly. I claim strength where it is real, in carrying BA requirements into engineering, and say where I am still learning."
        }
    ],
    "outcomes": [
        "A live product whose requirements, model and code one person shaped in one loop.",
        "Delivery skills that a spec handoff never exercises: migrations, deployments, operator feedback cycles and production debugging.",
        "A clearer next step: the same product judgement applied to agentic AI, while I build engineering depth on purpose."
    ],
    "nextStage": [
        "Next is the agentic layer on SabaiHub and the Master of IT, which is the structured version of the learning track this project started."
    ],
    "sectionLabels": {
        "overview": "The Reflection",
        "problemStatement": "The Gap That Motivated It",
        "solution": "What I Learned",
        "challengeApproachPairs": "Challenges + Approaches",
        "outcomes": "Outcomes",
        "nextStage": "What's Next"
    }
  },
  {
    id: "mybusiness-gov",
    title: "MyBusiness.gov",
    desc: "Proof-of-concept GovHack service concept that helps small businesses find the licences, permits, tax obligations and support programs that apply across federal, state and local government.",
    role: "Product & UX Lead",
    tags: ["AI", "React", "UX Design", "Gov Tech"],
    tools: ["React", "AI-assisted guidance", "Service Design", "Figma", "Miro"],
    image: "assets/mybusiness-gov-poster.jpg",
    video: {
      webm: "assets/mybusiness-gov-demo.webm",
      mp4: "assets/mybusiness-gov-demo.mp4",
      poster: "assets/mybusiness-gov-poster.jpg"
    },
    prototypeUrl: "https://v0-my-biz.vercel.app/",
    prototypeWalkthrough: {
      youtubeId: "LU496cP-FnY",
      description: "A short walkthrough of the prototype flow: ABN entry, business assessment, jurisdiction questions, and the compliance roadmap concept.",
      linkLabel: "Open live prototype"
    },
    year: "2025",
    badge: "National Runner-up",
    summary: {
      what: "Proof-of-concept GovHack prototype that helps small-business owners find the licences, permits, tax obligations and support that apply across government tiers.",
      did: "Framed the user problem, shaped the service journey, designed the prototype flow and delivered a working public-service concept within the hackathon limit.",
      result: "A clickable prototype and walkthrough that turn scattered government requirements into a step-by-step business roadmap."
    },
    overview: "MyBusiness.gov is a GovHack proof-of-concept that simplifies the regulatory journey for Australian small-business owners. The prototype tests one guided entry point to licences, permits, tax obligations and support programs, so users do not have to start from which agency owns what.",
    problemStatement: "Starting or running a small business in Australia means dealing with federal, state and local government processes with no clear sequence. Owners struggle to work out what applies to them, which agency owns each step, and what they must finish before they can operate.",
    solution: "A guided, AI-assisted service concept. It starts with a business profile, asks a few questions about requirements, and turns scattered government obligations into a step-by-step compliance roadmap in plain English.",
    keyDeliverables: [
      "Business profile and guided requirements assessment",
      "Federal, state and local obligation journey",
      "Plain-language compliance roadmap concept",
      "Prototype flow for licence, permit, tax and support-program guidance",
      "Responsive web interface for users with low digital literacy"
    ],
    challenges: [
      "Simplifying scattered government processes across federal, state and local levels",
      "Turning complex regulatory language into a user journey without presenting the prototype as official advice",
      "Building a coherent proof-of-concept in the 46-hour GovHack weekend"
    ],
    approaches: [
      "Built the concept around a guided assessment that maps business context to likely obligation categories",
      "Used a Hobart restaurant scenario to keep the prototype specific, testable and achievable in 46 hours",
      "Wireframed the user journey before writing any code, to validate the core flow"
    ],
    outcomes: [
      "Recognised as a national runner-up at Australia GovHack 2025",
      "Built a public-sector simplification story grounded in small-business needs",
      "Submitted a clickable proof-of-concept within the 46-hour GovHack window"
    ]
  },
  {
    id: "regionalmate",
    title: "RegionalMate",
    desc: "AI-powered relocation planning platform for people weighing a move from a metropolitan area to regional Australia. It brings decisions about jobs, housing, schools and lifestyle into one structured path.",
    tags: ["IBM watsonx", "AI", "UX Research", "React"],
    tools: ["IBM watsonx.ai", "React", "ABS Data APIs", "Figma", "Miro"],
    image: "assets/regionalmate-thumbnail.png",
    year: "2025",
    badge: "IBM Global Top 50",
    prototypeWalkthrough: {
      youtubeId: "fVqGKExg2Ds",
      description: "A short walkthrough of the RegionalMate prototype flow: user profiling, relocation priorities, location comparison, and AI-assisted regional planning.",
      linkLabel: "Watch walkthrough"
    },
    summary: {
      what: "AI-assisted relocation planning concept that helps people evaluate regional moves across work, housing, education, lifestyle and community.",
      did: "Used research synthesis, journey mapping and product framing to turn a scattered relocation decision into a structured prototype.",
      result: "Selected as IBM Global Top 50, with a complete prototype journey from profiling to a personalised relocation plan."
    },
    overview: "RegionalMate is an AI-powered decision support platform that helps Australians evaluate a move from a major city to a regional area. It gathers information across five life domains (employment, housing, education, lifestyle and community) and uses IBM watsonx.ai to generate personalised relocation plans.",
    problemStatement: "The Australian government has incentives and programs to encourage moves from cities to regional areas, but the decision overwhelms most people. Information about regional jobs, schools, housing and lifestyle is scattered across dozens of sources, so it is very hard to decide with confidence.",
    solution: "A structured, AI-assisted platform. It profiles users across five life domains, then generates a personalised comparison of regional locations and an action plan, using IBM watsonx.ai and real government data sources.",
    keyDeliverables: [
      "Profiling questionnaire across 5 life domains (work, housing, education, lifestyle, community)",
      "Location comparison engine using IBM watsonx.ai",
      "Personalised relocation score and recommendation report",
      "Regional area fact sheets with housing, employment, and amenity data",
      "Step-by-step relocation action plan generator"
    ],
    challenges: [
      "Designing one user journey for a complex decision with many variables",
      "Sourcing and normalising reliable regional data on employment, housing and services",
      "Building a polished prototype in a short hackathon"
    ],
    approaches: [
      "Interviewed users first to find what worries them about the decision, before designing any feature",
      "Built the product around personas and mapped each persona's priorities to a different entry point",
      "Used IBM watsonx.ai for natural language understanding and recommendations, with a data layer pulling from ABS and government APIs"
    ],
    outcomes: [
      "Selected as IBM Global Top 50 at the IBM watsonx.ai Hackathon 2025",
      "Recognised for depth of user research and quality of AI integration",
      "Prototype covered the full user journey from profiling to a personalised action plan"
    ]
  }
  ,
  {
    id: "from-design-thinking-to-user-stories",
    type: "article",
    parentId: "ba-practice",
    title: "From Design Thinking to User Stories: Discovery in Practice",
    desc: "How the Design Thinking framework finds the right solution: the five modes, the Double Diamond, and the step into story maps, user stories and acceptance criteria.",
    role: "Technical Business Analyst / Product Owner",
    tags: ["Article", "Design Thinking", "Story Mapping", "Requirements Engineering"],
    image: "assets/sabaihub-thumbnail.png",
    year: "2026",
    problemQuote: "The most common failure is not a missing feature; it is a built feature nobody asked for.",
    quoteSupportingOutside: true,
    "overview": [
      "Every user story begins long before it is written. The story on the card is ==the end of a conversation==: who does the work, how it happens today, where it breaks, and what 'better' means to the people involved. This piece covers how I run that conversation with the Design Thinking framework, the Stanford d.school's five modes (Empathize, Define, Ideate, Prototype, Test), followed by story mapping and requirements.",
      "I have run this loop in several settings: facilitating **20+ Design Thinking workshops** for large Thai corporates, shaping MVP roadmaps as a BA and Product Owner, and most recently turning a massage-shop workflow into SabaiHub and an interpreting business into an operations system. __The method holds whether a team or I do the build.__"
    ],
    "problemStatement": [
      "The Design Council's Double Diamond names the root cause: teams **skip the first diamond** (Discover and Define, where they explore and agree the problem) and jump straight into the second, building the solution. 'One of the greatest mistakes is to omit the left-hand diamond and end up solving the wrong problem.'",
      "Design Thinking is the counterweight, but only when it runs as ==evidence, not as theatre==. A workshop is not a decision, and an interview is not an opinion. The framework works because every mode produces an artifact you can test, trace and hand over."
    ],
    "solution": [
      "The first mode is **Empathize**. I talk to the people who do the work, with the discipline of an empathy interview: three open questions, a talk split in their favour, and a note-taker capturing verbatims while I listen. I watch the workflow as it exists today. The artifacts are an empathy map (what people say, do, think, and feel) and a journey map of the current state. The contradictions matter most: ==users who say one thing and do another== show the real pain.",
      "The second mode is **Define**, where research becomes insight. Insights go on sticky notes, one per note, and are sorted silently into themes through affinity clustering. The outputs are a point-of-view statement, **'[User] needs [X] because [insight]'**, and a set of How Might We questions. A How Might We question leads to solutions. It is broad enough to allow invention and narrow enough not to smuggle in a solution.",
      "Ideate, Prototype, and Test are the three modes that find the solution. Ideation is structured: brainwriting and Crazy 8s force quantity before critique, then dot voting and an impact/effort grid surface the shortlist. Prototypes match the risk: paper for flow, wireframes for structure, Wizard of Oz for features whose backend does not exist yet. Every prototype is tested with a handful of real users, **observed rather than asked**. I work by one rule: __prototype as if you know you're right, but test as if you know you're wrong__.",
      "What survives the test still has to pass the IDEO sweet spot: **desirable, feasible, and viable**. Desirability comes from the users; feasibility and viability enter when the prototype meets engineering and cost reality. ==Two out of three is a known failure mode==, and naming it changes what I send to the backlog.",
      "The validated solution becomes a story map. Jeff Patton's method inherits Design Thinking's journey thinking: the workflow laid out left to right as backbone activities, tasks hanging underneath, and a release slice drawn as the ==walking skeleton==, the thinnest experience that still changes the work. Each step turns into user stories, each story into Given/When/Then acceptance criteria. Traceability runs end to end: ==insight to point-of-view to HMW to prototype to story to criterion to test==.",
      "I do this in my own work. From the Amigos Translate build, the voucher-pay story is a real example: 'As bookings staff, when an interpreter has completed a job on mobile (voucher with actual times, note, signature), I want the job's Voucher tab to show the completion record, let me correct actual times and type travel km/minutes from the internal system, show me the calculated pay before I commit, and let me click Approve to persist an immutable VoucherPay snapshot, so pay moves from spreadsheet guesswork to a reviewed, rate-correct, auditable approval.' The acceptance criteria that follow have **one line per behaviour**: 'Given a job completed via the mobile route, the Voucher tab shows actual start/finish, derived duration, note, signatory name/role, travel inputs, and a preview with Wage/Travel/Total'; and the guards are written down too: 'When staff PATCH times or travel after approval, the update returns 409 with no mutation.' The story carries the user's intent, the criteria make it testable, and ==the link from workflow to test case survives all the way to delivery==."
    ],
    "challengeApproachPairs": [
      {
        "challenge": "A workshop with no decider is theatre: everyone leaves energised and nothing changes.",
        "approach": "The sponsor frames the challenge and closes it. Every session ends with an artifact and a next-steps matrix: one named owner and a date per action, with the first step inside a week."
      },
      {
        "challenge": "The loudest voice in the room decides, while the quietest person knows the real workflow.",
        "approach": "Write before you speak, vote anonymously with dots, and go round the room from the most junior. The grid settles the argument, not seniority."
      },
      {
        "challenge": "Stakeholders propose fixes before the problem is agreed, and the session becomes a design debate.",
        "approach": "Timebox divergence and convergence strictly. Agree the problem before any solution talk, and put early ideas on a visible parking lot."
      },
      {
        "challenge": "Prototype findings evaporate when the build starts; the evidence never reaches the backlog.",
        "approach": "The BA turns test results into backlog changes: results re-rank the backlog, failed hypotheses get dropped or descoped, and validated items pass Definition of Ready into delivery. Dual-track agile keeps discovery running while delivery runs."
      }
    ],
    "outcomes": [
      "A solution chosen on what users do, not on opinions. What users do with a prototype beats what a room says about an idea.",
      "A backlog traceable from insight to acceptance criterion, so nothing enters the build without a reason.",
      "An MVP cut that protects delivery. The walking skeleton is the thinnest slice that changes how the work happens."
    ],
    "nextStage": [
      "This is the front half of my delivery loop. The back half is ==Spec-Driven Development==: the same discipline after the backlog, writing the spec, building against it and testing against it. __Discovery and delivery are one loop.__"
    ],
    "sectionLabels": {
      "overview": "The Story",
      "problemStatement": "Why Discovery Goes Wrong",
      "solution": "The Framework, In Practice",
      "challengeApproachPairs": "Challenges + Approaches",
      "outcomes": "What It Produces",
      "nextStage": "Where This Fits"
    }
  }
];

const BUILD_NOTE_ORDER = [
  "why-i-built-sabaihub",
  "workflow-to-saas-architecture",
  "multi-tenancy-auth-and-data-ownership",
  "shipping-a-feature-through-the-full-sdlc",
  "technical-architecture-of-sabaihub",
  "ai-assisted-engineering-workflow",
  "technical-debt-debugging-and-refactoring",
  "what-sabaihub-taught-me-as-an-engineer",
  "from-design-thinking-to-user-stories"
];

window.BUILD_NOTES = window.PROJECTS
  .filter(project => project.type === "article")
  .map(note => ({ ...note, parentId: note.parentId || "sabaihub" }))
  .sort((a, b) => BUILD_NOTE_ORDER.indexOf(a.id) - BUILD_NOTE_ORDER.indexOf(b.id));

window.PROJECTS = window.PROJECTS.filter(project => project.type !== "article");

window.ACHIEVEMENTS = [
  { title: "University of Tasmania", award: "Winner: Outstanding ICT Individual Project, Business Process Improvement" },
  { title: "Australia GovHack 2025", award: "Runner-up, Tasmania's sole nominee", date: "Nov 2025" },
  { title: "IBM watsonx.ai Hackathon 2025", award: "Global Top 50 for RegionalMate", date: "Sep 2025" }
];
