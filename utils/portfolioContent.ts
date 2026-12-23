export type FocusKey = "solutions" | "ai" | "systems" | "global";

export type ProjectCategoryFilter =
  | "All"
  | "AI & Agents"
  | "Enterprise & Integrations"
  | "Multi-Tenant SaaS"
  | "Marketplaces";

export const portfolio = {
  person: {
    name: "Abubakar Sohail",
    firstName: "Abubakar",
    initials: "AS",
    role: "Solutions Engineer at Google",
    headlineRole: "Solutions Engineer at Google | Software & AI Engineering",
    shortTagline: "Solutions Engineering · Backend Systems · Applied AI",
    location: "Singapore",
    availability: "Happy to connect with engineers, technical leaders, and founders.",
    email: "abubakarsohail83@gmail.com",
    resume: "/as.pdf",
    github: "https://github.com/AbubakarSohail83",
    linkedin: "https://www.linkedin.com/in/abubakar-sohail-090b0015a/",
    siteUrl: "https://abubakarsohail.online",
    portrait: "/self.png",
    offDutyPortrait: "/test.jpeg",
  },
  navigation: [
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Architecture", href: "#architecture" },
    { label: "Writing", href: "#writing" },
    { label: "Contact", href: "#contact" },
  ],
  heroStats: [
    { label: "Current", value: "Google · SG", note: "Solutions Engineer" },
    { label: "Focus", value: "Systems & AI", note: "Backend, Cloud, Ads" },
    { label: "API Tuning", value: "~30% faster", note: "SQL & service profiling" },
    { label: "Delivered", value: "20+ systems", note: "SaaS, ERP, AI pipelines" },
  ],
  stackGroups: [
    {
      label: "Backend",
      items: "Python, FastAPI, Node.js, Ruby on Rails, Java, Micronaut",
    },
    {
      label: "AI & Data",
      items: "OpenAI, Gemini, Agentic Pipelines, PostgreSQL, Snowflake, Redis",
    },
    {
      label: "Mobile & Ads",
      items: "AdMob, Google Mobile Ads SDK, Android, iOS, Unity",
    },
    {
      label: "Cloud & Ops",
      items: "GCP, AWS, Azure DevOps, Docker, Kubernetes, ArgoCD, Dynatrace",
    },
  ],
  focusModes: [
    {
      id: "solutions" as FocusKey,
      label: "Solutions",
      badge: "Google · Singapore",
      summary:
        "Pitching and architecting scalable partner solutions and custom AI pipelines. Debugging production apps across Java, Android, iOS, and Unity with Core Eng, Product, and Sales.",
      highlights: [
        "Java · Android · iOS · Unity",
        "Custom AI pipelines",
        "Core Eng, Product & Sales",
      ],
    },
    {
      id: "ai" as FocusKey,
      label: "Applied AI",
      badge: "Production First",
      summary:
        "Building LLM and multi-agent workflows backed by deterministic schema checks, evaluation loops, and explicit fallbacks so outputs stay dependable.",
      highlights: ["FastAPI + OpenAI / Gemini", "Deterministic validation", "Micro1 AI Certified"],
    },
    {
      id: "systems" as FocusKey,
      label: "Systems",
      badge: "Interoperability",
      summary:
        "Integrating modern services with enterprise platforms like SAP S/4HANA, designing multi-tenant SaaS with RBAC, and keeping queues stable under load.",
      highlights: ["SAP S/4HANA & OpenAPI", "Multi-tenant RBAC", "K8s · ArgoCD · Dynatrace"],
    },
    {
      id: "global" as FocusKey,
      label: "Teams",
      badge: "Singapore · UTC+8",
      summary:
        "Based in Singapore, with years of delivery across distributed engineering and partner teams in Asia-Pacific, the UK, Europe, and the US.",
      highlights: ["Singapore home base", "APAC & UK / Europe overlap", "Cross-functional delivery"],
    },
  ],
  experience: [
    {
      id: "google",
      sequence: "01",
      status: "Current",
      company: "Google",
      role: "Solutions Engineer",
      period: "Sep 2026 — Present",
      location: "Singapore",
      domain: "AdMob · Custom AI & Partner Solutions",
      summary:
        "Pitching and architecting scalable partner solutions and custom AI pipelines, troubleshooting apps across Java, Android, iOS, and Unity, and working with Core Eng, Product, and Sales to grow the ads business.",
      challenge:
        "Partners run apps across very different stacks (Java, Android, iOS, Unity) and need fast root-cause fixes alongside scalable technical ideas that improve ads performance and partner satisfaction.",
      built:
        "Custom AI pipelines, scalable partner solutions, workflow automations, and hands-on fixes across AdMob, Google Mobile Ads SDK, and mediation.",
      result:
        "Lifted ads business impact and partner satisfaction by turning recurring integration blockers into repeatable solutions.",
      leadership:
        "Pitch new ideas, own their architecture end-to-end, and collaborate closely with Core Engineering, Product, and Sales stakeholders.",
      technologies: [
        "Solutions Architecture",
        "Custom AI Pipelines",
        "Java",
        "Android",
        "iOS",
        "Unity",
        "AdMob & Mobile Ads SDK",
        "Workflow Automation",
      ],
    },
    {
      id: "techprysm",
      sequence: "02",
      status: "Contract",
      company: "Techprysm",
      role: "Software Engineer",
      period: "Jun 2026 — Aug 2026",
      location: "US · Remote",
      domain: "Enterprise Integration · SAP S/4HANA",
      summary:
        "Built a contract-first integration layer connecting backend services with SAP S/4HANA using Java, Micronaut, OpenAPI, Azure DevOps, and Dynatrace.",
      challenge:
        "Enterprise apps needed standardized, reliable data exchange with SAP S/4HANA instead of brittle point-to-point integrations.",
      built:
        "RESTful Java and Micronaut services, OpenAPI contracts, data transformation and routing pipelines, Azure DevOps CI/CD, and Dynatrace observability.",
      result:
        "Standardized cross-team API contracts and cut down the time required to isolate distributed integration issues.",
      leadership:
        "Aligned consuming and backend teams around shared OpenAPI specs and production traces.",
      technologies: [
        "Java",
        "Micronaut",
        "SAP S/4HANA",
        "OpenAPI",
        "Azure DevOps",
        "Dynatrace",
      ],
    },
    {
      id: "devsinc-senior",
      sequence: "03",
      status: "Promoted · 3 yrs",
      company: "Devsinc",
      role: "Senior Software Engineer → Software Engineer",
      period: "Jul 2023 — Jul 2026",
      location: "Lahore · Global Clients",
      domain: "Multi-Tenant SaaS · Applied AI · Cloud",
      summary:
        "Promoted from Software Engineer to Senior while owning full-stack features, ~30% API latency reductions, GraphQL multi-tenant backends, and production LLM pipelines.",
      challenge:
        "Scaling international SaaS and marketplace platforms required fixing slow SQL paths, stabilizing third-party syncs, and shipping reliable AI workflows.",
      built:
        "Multi-tenant backends, GraphQL and REST APIs, FastAPI LLM analytics (OpenAI and Gemini), HubSpot and Beehiiv integrations, React design-system UI, and AWS/K8s/ArgoCD pipelines.",
      result:
        "Reduced API response times by ~30%, shipped production AI reputation analytics, and led the technical rebrand of a recruitment marketplace.",
      leadership:
        "Mentored junior engineers through reviews and pairing while running technical planning directly with global product teams.",
      technologies: [
        "Python",
        "FastAPI",
        "TypeScript",
        "Node.js",
        "Ruby on Rails",
        "React / Next.js",
        "GraphQL",
        "PostgreSQL",
        "AWS",
        "Docker & K8s",
        "ArgoCD",
      ],
    },
    {
      id: "technocares",
      sequence: "04",
      status: "Part-time",
      company: "TechnoCares",
      role: "Associate Software Engineer",
      period: "Mar 2023 — Apr 2023",
      location: "Lahore",
      domain: "Vehicle Marketplace · Full-Stack",
      summary:
        "Built modular React components and supported AngularJS and .NET/C# workflows for a vehicle listings and inspection marketplace.",
      challenge:
        "Modernize listing and inspection screens alongside an existing AngularJS and .NET codebase.",
      built:
        "Reusable React UI modules and marketplace workflows covering listings and vehicle inspections.",
      result:
        "Cleaner buyer flows and more maintainable frontend code.",
      leadership:
        "Worked with backend and QA engineers to reproduce edge cases and ship targeted fixes.",
      technologies: ["React", "AngularJS", "C#", ".NET Core", "MySQL"],
    },
    {
      id: "gdsc-freelance",
      sequence: "05",
      status: "2020 — 2023",
      company: "GDSC @ PUCIT & Independent",
      role: "Student Ambassador & Freelance Engineer",
      period: "2020 — Mar 2023",
      location: "Campus & Remote",
      domain: "Community · End-to-End Delivery",
      summary:
        "Co-organized PUCIT's first CodeFest with Google Developer Student Clubs while shipping 20+ full-stack applications for remote clients.",
      challenge:
        "Take ambiguous client briefs from discovery to production while growing an engineering community on campus.",
      built:
        "20+ full-stack web apps covering auth, APIs, databases, and deployments, alongside technical workshops and events.",
      result:
        "Built a habit of owning the full delivery lifecycle from scoping to post-launch support.",
      leadership:
        "Coordinated CodeFest planning and mentored students getting started in software engineering.",
      technologies: ["Node.js", "React", "Python", "PostgreSQL", "MongoDB"],
    },
  ],
  credentials: [
    {
      title: "Micro1 AI Engineer Certification",
      issuer: "micro1",
      date: "Mar 2026",
      badge: "Certification",
      detail: "Validated practical engineering in production AI systems and LLM workflows.",
    },
    {
      title: "BS Computer Science",
      issuer: "University of the Punjab (PUCIT)",
      date: "2019 — 2023",
      badge: "Degree",
      detail: "Algorithms, databases, distributed systems, and software engineering.",
    },
    {
      title: "GDSC CodeFest",
      issuer: "Google Developer Student Clubs",
      date: "2022 — 2023",
      badge: "Community",
      detail: "Co-organized PUCIT's inaugural CodeFest and competed in algorithmic programming.",
    },
  ],
  projects: [
    {
      id: "01",
      title: "Employer Reputation Navigator",
      filterCategory: "AI & Agents" as Exclude<ProjectCategoryFilter, "All">,
      category: "Applied AI · LLM Pipeline",
      tagline: "Converting unstructured employer reviews and CRM signals into structured vendor intelligence.",
      description:
        "Serverless FastAPI pipeline that ingests multi-source reviews, runs OpenAI and Gemini extraction with schema validation, and loads Snowflake for Looker dashboards.",
      problem:
        "Analysts were manually sorting through qualitative feedback scattered across Glassdoor, Indeed, HubSpot, and Zuora.",
      architecture:
        "Python and FastAPI on AWS Lambda orchestrating OpenAI and Gemini extraction before normalizing outputs into Snowflake.",
      decisions:
        "Separated ingestion, model extraction, validation, and warehouse loading so each stage can be retried and updated independently.",
      tradeoff:
        "Serverless Lambda kept idle costs near zero, which required explicit batching, timeout budgets, and idempotent retries.",
      impact:
        "Replaced manual review tracking with repeatable, near-real-time reputation metrics.",
      metrics: ["OpenAI + Gemini", "FastAPI on Lambda", "Snowflake → Looker"],
      stack: ["Python", "FastAPI", "AWS Lambda", "OpenAI", "Gemini", "Snowflake"],
      diagramNodes: ["Reviews & CRM", "FastAPI", "LLM + Validator", "Snowflake"],
    },
    {
      id: "02",
      title: "SAP S/4HANA Integration Layer",
      filterCategory: "Enterprise & Integrations" as Exclude<ProjectCategoryFilter, "All">,
      category: "Enterprise Integration",
      tagline: "Contract-first middleware bridging internal backend services with SAP S/4HANA.",
      description:
        "Java and Micronaut REST services governed by OpenAPI specifications to validate, transform, and route enterprise payloads into SAP.",
      problem:
        "Point-to-point SAP integrations were brittle, poorly documented, and slow to troubleshoot when schemas drifted.",
      architecture:
        "Micronaut services backed by OpenAPI contracts, Azure DevOps CI/CD pipelines, and end-to-end Dynatrace tracing.",
      decisions:
        "Made OpenAPI the shared contract across teams and isolated SAP-specific payload mapping behind dedicated adapter services.",
      tradeoff:
        "Contract-first reviews added a small upfront step per endpoint, but significantly reduced integration regressions.",
      impact:
        "Predictable SAP interoperability, faster team onboarding, and clear production observability in Dynatrace.",
      metrics: ["SAP S/4HANA", "OpenAPI Contracts", "Dynatrace APM"],
      stack: ["Java", "Micronaut", "SAP S/4HANA", "OpenAPI", "Azure DevOps", "Dynatrace"],
      diagramNodes: ["Internal Apps", "OpenAPI", "Micronaut", "SAP S/4HANA"],
    },
    {
      id: "03",
      title: "MapleHR",
      filterCategory: "Multi-Tenant SaaS" as Exclude<ProjectCategoryFilter, "All">,
      category: "Multi-Tenant SaaS",
      tagline: "Enterprise HR platform with tenant isolation, RBAC, and audit logging.",
      description:
        "Multi-tenant HR engine supporting employee lifecycles, org hierarchies, payroll integrations, leave/claims approvals, ticketing, and event-driven notifications.",
      problem:
        "Enterprises needed multi-level approval hierarchies without sacrificing tenant data isolation or relational query speed.",
      architecture:
        "Node.js and Rails backend services over PostgreSQL and Redis with domain-layer RBAC, audit logs, and React admin dashboards.",
      decisions:
        "Enforced tenant boundaries in the domain layer and moved notification fan-out to async workers to keep core writes fast.",
      tradeoff:
        "Async notifications introduced slight eventual consistency in activity feeds in exchange for reliable core approvals.",
      impact:
        "Streamlined enterprise HR operations with auditable permissions and responsive admin workflows.",
      metrics: ["Multi-Tenant RBAC", "Audit Trails", "Async Workflows"],
      stack: ["Node.js", "Ruby on Rails", "React", "PostgreSQL", "Redis"],
      link: "https://maplehr.io",
      diagramNodes: ["React UI", "RBAC Layer", "Domain APIs", "Postgres + Events"],
    },
    {
      id: "04",
      title: "TrueCar",
      filterCategory: "Marketplaces" as Exclude<ProjectCategoryFilter, "All">,
      category: "Distributed Marketplace",
      tagline: "Real-time dealer pricing and local inventory at high traffic.",
      description:
        "Multi-tenant automotive marketplace combining Next.js SSR with GraphQL resolvers over Ruby on Rails services, PostgreSQL, and Redis.",
      problem:
        "Buyers need fast, accurate local inventory and pricing under heavy search load.",
      architecture:
        "Next.js frontend calling purpose-built GraphQL resolvers backed by Rails microservices, targeted Redis caching, and optimized Postgres queries.",
      decisions:
        "Shaped GraphQL payloads per view (~25% less over-fetching) and kept cache invalidation explicit on hot inventory.",
      tradeoff:
        "Explicit domain cache invalidation required more care than broad TTLs, preventing stale dealership pricing.",
      impact:
        "Faster local inventory searches and lower database load during peak traffic.",
      metrics: ["~25% Less Over-Fetching", "Next.js SSR", "GraphQL + Redis"],
      stack: ["Next.js", "React", "GraphQL", "Ruby on Rails", "PostgreSQL", "Redis"],
      link: "https://truecar.com",
      diagramNodes: ["Next.js SSR", "GraphQL", "Rails Services", "Redis + Postgres"],
    },
    {
      id: "05",
      title: "Talivity",
      filterCategory: "Enterprise & Integrations" as Exclude<ProjectCategoryFilter, "All">,
      category: "CRM & Marketplace",
      tagline: "Unifying recruitment software discovery with HubSpot and Beehiiv sync.",
      description:
        "TypeScript and Node.js marketplace connecting software discovery, CRM context, and automated campaigns, plus a full frontend rebrand.",
      problem:
        "Teams were managing disconnected tools, stale CRM records, and manual campaign updates.",
      architecture:
        "React and TypeScript frontend over Node.js/Express, PostgreSQL, and isolated sync adapters for HubSpot and Beehiiv.",
      decisions:
        "Wrapped external APIs behind dedicated adapter modules so vendor quirks stayed out of core domain tables.",
      tradeoff:
        "Near-real-time background sync avoided fragile synchronous coupling when third-party APIs slowed down.",
      impact:
        "Removed manual campaign reconciliation and modernized the UX without disrupting live workflows.",
      metrics: ["HubSpot + Beehiiv", "UX Rebrand", "Adapter Pattern"],
      stack: ["TypeScript", "Node.js", "React", "PostgreSQL", "HubSpot", "Beehiiv"],
      link: "https://www.talivity.com",
      diagramNodes: ["React UI", "Node.js Core", "Sync Adapters", "HubSpot & Beehiiv"],
    },
    {
      id: "06",
      title: "VU Custom",
      filterCategory: "Marketplaces" as Exclude<ProjectCategoryFilter, "All">,
      category: "Commerce & Automation",
      tagline: "Live 2D/3D product customization wired directly to fulfillment specs.",
      description:
        "Personalization platform translating interactive customer previews into deterministic, manufacturable order specifications.",
      problem:
        "Custom orders frequently broke down between visual previews and what production teams could actually manufacture.",
      architecture:
        "React 2D/3D configurator paired with Ruby on Rails domain logic and automated fulfillment handoffs.",
      decisions:
        "Treated structured production specs as the source of truth so every live preview stayed valid downstream.",
      tradeoff:
        "Bounded freeform canvas edge cases slightly to guarantee accurate fulfillment payloads.",
      impact:
        "Reduced manual rework between ecommerce checkout and factory production.",
      metrics: ["2D/3D Preview", "Deterministic Specs", "Order Automation"],
      stack: ["Ruby on Rails", "React", "PostgreSQL", "3D Preview", "Automation"],
      diagramNodes: ["2D/3D Studio", "Spec Check", "Rails Domain", "Fulfillment"],
    },
  ],
  linkedinNotes: [
    {
      id: "multi-agent-scaling",
      badge: "LinkedIn · AI Systems",
      date: "Dec 2026",
      title: "Scaling Multi-Agent Systems Without Amplifying Errors",
      summary:
        "Notes on the Google Research / MIT scaling agents paper: why unvalidated parallel agents can amplify errors 15x+, and why deterministic checks outperform another LLM prompt.",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7537435900398612480/",
    },
    {
      id: "backpressure-production",
      badge: "LinkedIn · Distributed Systems",
      date: "Aug 2026",
      title: "Why Queues Alone Won't Save You: Backpressure in Production",
      summary:
        "When an API takes 1,000 req/s and the DB handles 400, the remaining 600 pile into memory and outages. Practical notes on bounded queues, HTTP 429s, and exponential backoff.",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7488659504818204672/",
    },
  ],
  impact: [
    {
      value: "11s → 1.5s",
      label: "Page-load recovery",
      detail: "Profiling and query reduction turned a slow blocking flow into a responsive screen.",
    },
    {
      value: "~30%",
      label: "Faster API responses",
      detail: "SQL tuning and legacy service refactoring across Node.js and Rails backends.",
    },
    {
      value: "~25%",
      label: "Less over-fetching",
      detail: "Focused GraphQL contracts trimmed payload weight and eased database load.",
    },
    {
      value: "20+",
      label: "Systems shipped",
      detail: "End-to-end delivery from technical scoping and architecture to production support.",
    },
  ],
  principles: [
    {
      number: "01",
      title: "Clarity over cleverness.",
      body: "Good architecture should be readable by an on-call teammate at 2 AM without a secret handbook.",
    },
    {
      number: "02",
      title: "Treat AI as probabilistic infrastructure.",
      body: "Reliable AI features pair models with deterministic validators, fallbacks, and real traces.",
    },
    {
      number: "03",
      title: "Stay close to the real bottleneck.",
      body: "Whether debugging an Android/Unity SDK issue or profiling Postgres, direct context beats assumptions.",
    },
  ],
  architecture: [
    {
      id: "discovery",
      label: "Surface",
      purpose: "Fast UIs and clean SDK integrations that keep complex capabilities straightforward.",
      technologies: ["React", "Next.js", "TypeScript", "Android / iOS / Unity"],
    },
    {
      id: "contracts",
      label: "Contracts",
      purpose: "Explicit API boundaries and adapters for safe enterprise and partner integrations.",
      technologies: ["OpenAPI", "REST", "GraphQL", "SAP S/4HANA"],
    },
    {
      id: "intelligence",
      label: "Domain & AI",
      purpose: "Core services and LLM pipelines protected by deterministic validation and evals.",
      technologies: ["Python / FastAPI", "Node.js", "Rails", "Java", "OpenAI & Gemini"],
    },
    {
      id: "state",
      label: "State & Flow",
      purpose: "Durable schemas, multi-tenant RBAC, backpressure-aware queues, and targeted caching.",
      technologies: ["PostgreSQL", "Snowflake", "Redis", "Kafka"],
    },
    {
      id: "operations",
      label: "Cloud & Ops",
      purpose: "Repeatable GitOps releases and traces so production behavior stays observable.",
      technologies: ["GCP", "AWS", "Azure DevOps", "Docker", "K8s", "ArgoCD", "Dynatrace"],
    },
  ],
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
export type PortfolioExperience = (typeof portfolio.experience)[number];
