import type { Metadata, Viewport } from "next";
import type React from "react";
import "./globals.css";
import { portfolio } from "@/utils/portfolioContent";

const { person } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: {
    default: `${person.name} — Senior Software Engineer`,
    template: `%s — ${person.name}`,
  },
  applicationName: `${person.name} Engineering`,
  description:
    "Senior Software Engineer building scalable products, backend systems, production AI workflows, and reliable cloud platforms.",
  keywords: [
    person.name,
    "Senior Software Engineer",
    "Backend Engineer",
    "Full Stack Engineer",
    "AI Engineer",
    "Platform Engineer",
    "Solutions Engineer",
    "TypeScript",
    "Node.js",
    "Python",
    "Ruby on Rails",
    "GraphQL",
    "AWS",
    "Glasgow",
    "United Kingdom",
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
    locale: "en_GB",
    url: "/",
    title: `${person.name} — Senior Software Engineer`,
    description:
      "Scalable products, intelligent systems, and reliable platforms—engineered with product context.",
    siteName: `${person.name} Engineering`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${person.name}, Senior Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — Senior Software Engineer`,
    description:
      "Scalable products, intelligent systems, and reliable platforms—engineered with product context.",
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
  colorScheme: "dark light",
  themeColor: "#0c0d0d",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${person.siteUrl}/#person`,
      name: person.name,
      jobTitle: person.role,
      url: person.siteUrl,
      image: `${person.siteUrl}/self.png`,
      email: `mailto:${person.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Glasgow",
        addressCountry: "GB",
      },
      sameAs: [person.github, person.linkedin],
      knowsAbout: [
        "Full-stack product engineering",
        "Backend architecture",
        "Artificial intelligence applications",
        "Cloud infrastructure",
        "Developer experience",
        "Distributed systems",
        "Technical leadership",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${person.siteUrl}/#website`,
      url: person.siteUrl,
      name: `${person.name} Engineering`,
      publisher: { "@id": `${person.siteUrl}/#person` },
      inLanguage: "en-GB",
    },
    {
      "@type": "ProfilePage",
      "@id": `${person.siteUrl}/#profile`,
      url: person.siteUrl,
      name: `${person.name} — Senior Software Engineer`,
      isPartOf: { "@id": `${person.siteUrl}/#website` },
      mainEntity: { "@id": `${person.siteUrl}/#person` },
      hasPart: portfolio.projects.map((project) => ({
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        about: project.category,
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
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var p=new URLSearchParams(location.search).get('theme');var s=p==='light'||p==='dark'?p:localStorage.getItem('theme');var t=s==='light'?'light':'dark';document.documentElement.dataset.theme=t;if(p==='light'||p==='dark')localStorage.setItem('theme',t)}catch(e){document.documentElement.dataset.theme='dark'}",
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
