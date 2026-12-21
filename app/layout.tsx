import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";
import "./globals.css";
import { portfolio } from "@/utils/portfolioContent";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body-loaded",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono-loaded",
  display: "swap",
});

const { person } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: {
    default: `${person.name} — Solutions Engineer @ Google | AI & Forward Deployed Architecture`,
    template: `%s — ${person.name}`,
  },
  applicationName: `${person.name} — Studio & Engineering`,
  description:
    "Abubakar Sohail is a Solutions Engineer at Google in Singapore specializing in Forward Deployed Engineering (FDE), AI Solutions Architecture, Agentic Workflows, Enterprise Integrations (SAP S/4HANA, Cloud, Multi-Tenant SaaS), and Backend Distributed Systems across Singapore, APAC, UK, and EMEA.",
  keywords: [
    person.name,
    "Solutions Engineer Google Singapore",
    "Forward Deployed Engineer",
    "Forward Deployed AI Engineer",
    "AI Solutions Architect",
    "Applied AI Engineer",
    "Solutions Architect Singapore",
    "Solutions Architect UK",
    "Forward Deployed Engineer APAC",
    "Forward Deployed Engineer EMEA",
    "Agentic AI Workflows",
    "Multi-Agent Systems",
    "LLM Production Pipelines",
    "Enterprise Integration Engineer",
    "SAP S/4HANA Integration",
    "Distributed Systems",
    "Backpressure Architecture",
    "Python",
    "FastAPI",
    "TypeScript",
    "Node.js",
    "Ruby on Rails",
    "Java Micronaut",
    "OpenAPI",
    "GraphQL",
    "PostgreSQL",
    "Google Cloud",
    "AWS",
    "Kubernetes",
    "ArgoCD",
    "Custom AI Pipelines",
    "Android",
    "iOS",
    "Unity",
    "AdMob",
    "Singapore",
    "APAC",
    "United Kingdom",
    "EMEA",
  ],
  authors: [{ name: person.name, url: person.siteUrl }],
  creator: person.name,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_SG",
    alternateLocale: ["en_GB", "en_US"],
    url: "/",
    title: `${person.name} — Solutions Engineer @ Google | AI & Forward Deployed Architecture`,
    description:
      "Bridging frontier AI, enterprise integrations, and distributed cloud systems across Singapore, APAC, UK, and EMEA.",
    siteName: `${person.name} — Engineering Studio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${person.name} — Solutions Engineer at Google Singapore | AI & Forward Deployed Architecture`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — Solutions Engineer @ Google | AI & Forward Deployed Architecture`,
    description:
      "Solutions Engineer at Google Singapore focused on Forward Deployed Engineering, AI Solutions Architecture, and enterprise systems across APAC, UK & EMEA.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#151311" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${person.siteUrl}/#person`,
      name: person.name,
      jobTitle: "Solutions Engineer",
      description:
        "Solutions Engineer at Google in Singapore focusing on Forward Deployed Engineering, AI Solutions Architecture, enterprise integrations, and distributed backend systems across Singapore, APAC, UK, and EMEA.",
      worksFor: {
        "@type": "Organization",
        name: "Google",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of the Punjab",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Micro1 AI Engineer Certification",
          credentialCategory: "certification",
          recognizedBy: {
            "@type": "Organization",
            name: "micro1",
          },
        },
      ],
      url: person.siteUrl,
      image: `${person.siteUrl}/self.png`,
      email: `mailto:${person.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Singapore",
        addressCountry: "SG",
      },
      sameAs: [person.github, person.linkedin],
      knowsAbout: [
        "Forward Deployed Engineering",
        "AI Solutions Architecture",
        "Applied AI and Agentic Workflows",
        "Multi-Agent Systems and Deterministic Validation",
        "Enterprise Systems Integration (SAP S/4HANA, OpenAPI)",
        "Distributed Systems and Backpressure",
        "Backend Architecture (Python, FastAPI, Node.js, Ruby on Rails, Java Micronaut)",
        "Multi-Tenant SaaS and RBAC",
        "Cloud Platforms (GCP, AWS, Azure DevOps, Docker, Kubernetes, ArgoCD)",
        "Ad Tech, Mobile Monetization (AdMob, Android, iOS, Unity, Java) and Partner Solutions Engineering",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${person.siteUrl}/#website`,
      url: person.siteUrl,
      name: `${person.name} — Engineering Studio`,
      publisher: { "@id": `${person.siteUrl}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${person.siteUrl}/#profile`,
      url: person.siteUrl,
      name: `${person.name} — Solutions Engineer @ Google | AI & Forward Deployed Architecture`,
      isPartOf: { "@id": `${person.siteUrl}/#website` },
      mainEntity: { "@id": `${person.siteUrl}/#person` },
      hasPart: portfolio.projects.map((project) => ({
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        about: project.category,
        keywords: project.stack.join(", "),
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var p=new URLSearchParams(location.search).get('theme');var s=p==='light'||p==='dark'?p:localStorage.getItem('studio_theme_v2');var t=s==='dark'?'dark':'light';document.documentElement.dataset.theme=t;if(p==='light'||p==='dark')localStorage.setItem('studio_theme_v2',t)}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
