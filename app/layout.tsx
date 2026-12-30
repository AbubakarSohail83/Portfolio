import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";
import "./globals.css";
import { VisitTracker } from "@/components/VisitTracker";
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
    default: `${person.name} — Solutions Engineer at Google | Software & AI Engineering`,
    template: `%s — ${person.name}`,
  },
  applicationName: person.name,
  description:
    "Abubakar Sohail is a Solutions Engineer at Google in Singapore with a background in software engineering, customer engineering, forward deployed AI solutions, SAP S/4HANA enterprise integrations, and distributed backend systems across APAC, the UK, and EMEA.",
  keywords: [
    person.name,
    "Solutions Engineer",
    "Solutions Engineer Google",
    "Google Solutions Engineer Singapore",
    "Customer Engineer",
    "Partner Solutions Engineer",
    "Forward Deployed Engineer",
    "Forward Deployed AI Engineer",
    "AI Solutions Architect",
    "AI Engineer",
    "Applied AI Engineer",
    "Senior Software Engineer",
    "Software Engineer Singapore",
    "Backend Engineer",
    "Custom AI Pipelines",
    "Multi-Agent Systems",
    "Distributed Systems",
    "Backpressure",
    "SAP S/4HANA Integration",
    "AdMob",
    "Google Mobile Ads SDK",
    "Android",
    "iOS",
    "Unity",
    "Java",
    "Micronaut",
    "Python",
    "FastAPI",
    "TypeScript",
    "Node.js",
    "Ruby on Rails",
    "GraphQL",
    "PostgreSQL",
    "Google Cloud",
    "AWS",
    "Kubernetes",
    "ArgoCD",
    "Singapore",
    "APAC",
    "United Kingdom",
    "EMEA",
  ],
  authors: [{ name: person.name, url: person.siteUrl }],
  creator: person.name,
  publisher: person.name,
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
    title: `${person.name} — Solutions Engineer at Google | Software & AI Engineering`,
    description:
      "Solutions Engineer at Google in Singapore. Building scalable partner solutions, enterprise integrations, distributed backends, and production AI pipelines.",
    siteName: person.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${person.name} — Solutions Engineer at Google`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — Solutions Engineer at Google | Software & AI Engineering`,
    description:
      "Solutions Engineer at Google in Singapore working across backend systems, enterprise integrations, mobile ads, and applied AI.",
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
      alternateName: ["Abubakar Sohail Google", "Abubakar Sohail Engineer"],
      jobTitle: "Solutions Engineer",
      description:
        "Solutions Engineer at Google in Singapore experienced in customer engineering, forward deployed engineering, AI solutions architecture, software engineering, SAP S/4HANA integrations, and distributed backend systems across Singapore, APAC, UK, and EMEA.",
      worksFor: {
        "@type": "Organization",
        name: "Google",
        url: "https://about.google",
      },
      hasOccupation: [
        { "@type": "Occupation", name: "Solutions Engineer" },
        { "@type": "Occupation", name: "Customer Engineer" },
        { "@type": "Occupation", name: "Forward Deployed Engineer" },
        { "@type": "Occupation", name: "AI Engineer" },
        { "@type": "Occupation", name: "Senior Software Engineer" },
      ],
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
      workLocation: [
        { "@type": "Place", name: "Singapore" },
        { "@type": "Place", name: "Asia-Pacific (APAC)" },
        { "@type": "Place", name: "United Kingdom" },
        { "@type": "Place", name: "EMEA" },
      ],
      sameAs: [person.github, person.linkedin],
      knowsAbout: [
        "Solutions Engineering",
        "Customer Engineering",
        "Forward Deployed Engineering",
        "AI Solutions Architecture",
        "Applied AI and Custom AI Pipelines",
        "Multi-Agent Systems and Deterministic Validation",
        "Enterprise Systems Integration (SAP S/4HANA, OpenAPI)",
        "Distributed Systems, Backpressure, and Outbox Patterns",
        "Backend Software Engineering (Python, FastAPI, Node.js, Ruby on Rails, Java, Micronaut)",
        "Multi-Tenant SaaS and RBAC",
        "Cloud Infrastructure (GCP, AWS, Azure DevOps, Docker, Kubernetes, ArgoCD, Dynatrace)",
        "Ad Tech and Mobile App Troubleshooting (AdMob, Android, iOS, Unity, Java)",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${person.siteUrl}/#website`,
      url: person.siteUrl,
      name: `${person.name} — Software & Solutions Engineering`,
      publisher: { "@id": `${person.siteUrl}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${person.siteUrl}/#profile`,
      url: person.siteUrl,
      name: `${person.name} — Solutions Engineer at Google`,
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
        <VisitTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
