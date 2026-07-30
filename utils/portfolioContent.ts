export const portfolio = {
  person: {
    name: "Abubakar Sohail",
    initials: "AS",
    role: "Senior Software Engineer",
    location: "Glasgow, United Kingdom",
    availability: "Open to senior engineering and technical consulting conversations",
    email: "abubakarsohail83@gmail.com",
    resume: "/as.pdf",
    github: "https://github.com/AbubakarSohail83",
    linkedin: "https://linkedin.com/in/abubakar-sohail-090b0015a",
    siteUrl: "https://abubakarsohail.online",
  },
  navigation: [
    { label: "Origin", href: "#origin" },
    { label: "Journey", href: "#journey" },
    { label: "Missions", href: "#missions" },
    { label: "Systems", href: "#systems" },
    { label: "Contact", href: "#contact" },
  ],
  experience: [
    {
      sequence: "03",
      company: "Devsinc",
      role: "Senior Software Engineer",
      period: "2023 — present",
      location: "International product teams",
      challenge:
        "Turn complex, multi-tenant product requirements into systems that remain fast, observable, and supportable as they scale.",
      built:
        "Backend services, GraphQL and REST APIs, AI-enabled analytics, FastAPI data pipelines, and cloud delivery workflows across marketplace and SaaS products.",
      result:
        "Improved API response times by 20–30%, shipped production AI workflows, and strengthened reliability across application, data, and infrastructure layers.",
      leadership:
        "Led delivery with junior engineers, ran code reviews and debugging sessions, and helped new hires build confidence in project standards.",
      technologies: [
        "TypeScript",
        "Node.js",
        "FastAPI",
        "Rails",
        "GraphQL",
        "PostgreSQL",
        "AWS",
        "Docker",
      ],
    },
    {
      sequence: "02",
      company: "Technocares",
      role: "Software Engineer",
      period: "2023",
      location: "Product engineering",
      challenge:
        "Stabilize and evolve full-stack applications while improving a slow, fragmented user experience.",
      built:
        "Frontend workflows, backend APIs, data flows, and production fixes across Node.js, React, Angular, and .NET systems.",
      result:
        "Reduced frontend loading time by 20% and improved the consistency of production issue resolution.",
      leadership:
        "Worked across disciplines to reproduce issues, clarify root causes, and land maintainable fixes.",
      technologies: ["Node.js", "React", "Angular", "C#", ".NET"],
    },
    {
      sequence: "01",
      company: "Independent",
      role: "Freelance Software Engineer",
      period: "2020 — 2022",
      location: "Remote client delivery",
      challenge:
        "Translate incomplete client briefs into dependable products with clear scope, delivery, and support.",
      built:
        "More than 20 full-stack applications covering authentication, integrations, data processing, deployment, and responsive product interfaces.",
      result:
        "Delivered end-to-end products for international clients and established a practical foundation in product ownership.",
      leadership:
        "Owned discovery, technical decisions, implementation, deployment, and client communication.",
      technologies: ["Node.js", "React", "Python", "MongoDB", "PostgreSQL"],
    },
  ],
  projects: [
    {
      id: "01",
      title: "Employer Reputation Navigator",
      category: "AI & automation",
      description:
        "An intelligence pipeline that converts fragmented employer and market data into decision-ready reputation signals.",
      problem:
        "Recruitment vendors needed usable insight from high-volume, unstructured data spread across reviews, CRM, billing, and market sources.",
      architecture:
        "FastAPI services on AWS Lambda orchestrate OpenAI and Gemini analysis before normalizing outputs into Snowflake for Looker dashboards.",
      decisions:
        "Separated ingestion, model analysis, normalization, and presentation so every stage can be retried, inspected, and evolved independently.",
      tradeoff:
        "Serverless execution reduced idle cost and operational weight, while requiring strict timeout, batching, and failure-handling boundaries.",
      impact:
        "Turned qualitative market noise into repeatable metrics and near-real-time vendor intelligence.",
      stack: ["Python", "FastAPI", "AWS Lambda", "OpenAI", "Gemini", "Snowflake"],
    },
    {
      id: "02",
      title: "TrueCar",
      category: "Product & distributed systems",
      description:
        "A multi-tenant automotive marketplace serving real-time pricing and inventory through a distributed product platform.",
      problem:
        "Millions of buyers need accurate, local vehicle data without sacrificing search performance, SEO, or frontend responsiveness.",
      architecture:
        "Next.js and React at the experience layer, GraphQL resolver orchestration over Rails services, with PostgreSQL and Redis behind the domain.",
      decisions:
        "Used server rendering for discoverability, resolver-level data shaping for efficiency, and targeted caching for high-read workflows.",
      tradeoff:
        "Aggressive caching improves latency but raises invalidation risk, so caching remained explicit and domain-aware.",
      impact:
        "Supported a high-traffic buying journey with transparent pricing and faster access to local inventory.",
      stack: ["Next.js", "React", "GraphQL", "Ruby on Rails", "PostgreSQL", "Redis"],
      link: "https://truecar.com",
    },
    {
      id: "03",
      title: "Talivity",
      category: "Platform engineering",
      description:
        "A recruitment technology marketplace that unifies product discovery, CRM context, and campaign operations.",
      problem:
        "Recruitment teams were navigating disconnected tools, stale marketing data, and inconsistent campaign workflows.",
      architecture:
        "A TypeScript product surface backed by Node.js services, PostgreSQL, and integration adapters for HubSpot and Beehiiv.",
      decisions:
        "Kept external integrations behind explicit adapters and synchronization jobs to prevent vendor-specific logic leaking into the core domain.",
      tradeoff:
        "Near-real-time synchronization was more resilient than hard real-time coupling and easier for teams to operate.",
      impact:
        "Created a coherent software discovery and campaign workflow across a fragmented vendor ecosystem.",
      stack: ["TypeScript", "Node.js", "React", "PostgreSQL", "HubSpot", "Beehiiv"],
      link: "https://www.talivity.com",
    },
    {
      id: "04",
      title: "VU Custom",
      category: "Commerce & product engineering",
      description:
        "A product personalization system connecting customer creativity to fulfillment-ready production data.",
      problem:
        "Buyers needed confidence in highly customized products while production teams needed precise, automatable order specifications.",
      architecture:
        "Rails domain workflows and a React configuration experience coordinate 2D/3D previews, order data, and fulfillment handoff.",
      decisions:
        "Made the preview part of the validation loop and treated production data—not the visual editor—as the source of truth.",
      tradeoff:
        "Rich previews add complexity, so the workflow prioritized deterministic order output over purely visual flexibility.",
      impact:
        "Reduced ambiguity between ecommerce orders and the production process for personalized products.",
      stack: ["Ruby on Rails", "React", "PostgreSQL", "3D preview", "Automation"],
    },
  ],
  architecture: [
    {
      id: "interface",
      label: "Experience",
      purpose: "Fast, accessible product surfaces that make system state understandable.",
      technologies: ["React", "Next.js", "TypeScript"],
    },
    {
      id: "contract",
      label: "Contract",
      purpose: "Deliberate boundaries for validation, composition, and predictable change.",
      technologies: ["REST", "GraphQL", "Node.js"],
    },
    {
      id: "domain",
      label: "Domain",
      purpose: "Services organized around product responsibilities—not framework convenience.",
      technologies: ["FastAPI", "Django", "Rails"],
    },
    {
      id: "state",
      label: "State",
      purpose: "Durable data models, clear ownership, and caching with explicit invalidation.",
      technologies: ["PostgreSQL", "Redis", "Kafka"],
    },
    {
      id: "operations",
      label: "Operations",
      purpose: "Repeatable delivery with signals that make production behaviour debuggable.",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Datadog"],
    },
  ],
  impact: [
    {
      value: "11s → 1.5s",
      label: "Page-load recovery",
      detail: "Profiling, query reduction, and a tighter delivery path turned a blocking wait into a responsive product flow.",
    },
    {
      value: "≈30%",
      label: "Faster API responses",
      detail: "Resolver, service, and database-path optimisation improved critical request latency.",
    },
    {
      value: "≈25%",
      label: "Less over-fetching",
      detail: "Purpose-built GraphQL contracts reduced unnecessary data transfer and downstream work.",
    },
    {
      value: "20+",
      label: "Products delivered",
      detail: "End-to-end ownership across client discovery, architecture, implementation, deployment, and support.",
    },
  ],
  principles: [
    "Make the system legible before making it clever.",
    "Optimise the path users and operators actually feel.",
    "Use AI where it creates leverage—and design for uncertainty.",
  ],
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
