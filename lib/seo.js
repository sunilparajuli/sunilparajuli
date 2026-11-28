import { profile } from "@/data/profile";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sunilparajuli.com").origin;
export const siteName = "Sunil Parajuli";
export const siteTitle =
  "Sunil Parajuli — Solution Architect · Social Protection & Digital Health";
export const siteDescription =
  "Sunil Parajuli is a Kathmandu-based solution architect for social security, health insurance and digital public infrastructure: openIMIS, HL7 FHIR interoperability, openCRVS and applied AI for public services.";
export const siteKeywords = [
  "Sunil Parajuli",
  "Solution Architect Nepal",
  "social protection",
  "social security systems",
  "health insurance",
  "openIMIS",
  "HL7 FHIR",
  "openHIM",
  "openCRVS",
  "digital public infrastructure",
  "digital public goods",
  "e-Governance",
  "health informatics",
  "Social Security Fund Nepal",
  "GIZ",
  "ILO",
  "interoperability",
  "Kathmandu",
];
export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).href;

/**
 * Per-page metadata. Social images come from the `opengraph-image` file
 * conventions (app/opengraph-image.jsx and per-project images), so none are
 * set here; Next.js adds them automatically for every route below them.
 */
export function pageMetadata(title, description, path, { type = "website", keywords = [] } = {}) {
  const fullTitle = path === "/" ? siteTitle : `${title} | ${siteName}`;
  return {
    title: path === "/" ? { absolute: siteTitle } : title,
    description,
    keywords: [...new Set([...keywords, ...siteKeywords])],
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type,
      locale: "en_US",
      siteName,
      title: fullTitle,
      description,
      url: absoluteUrl(path),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const personId = `${siteUrl}/#person`;

export const personJsonLd = {
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  url: siteUrl,
  image: absoluteUrl(profile.photo),
  email: `mailto:${profile.email}`,
  jobTitle: "Solution Architect",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  worksFor: { "@type": "Organization", name: "Tinker Technology" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Nepal Open University" },
    { "@type": "CollegeOrUniversity", name: "Kathmandu University" },
  ],
  knowsLanguage: ["en", "ne", "hi"],
  knowsAbout: [
    "Social protection systems",
    "Social security administration",
    "Health insurance",
    "openIMIS",
    "HL7 FHIR",
    "openHIM",
    "openCRVS",
    "Digital public infrastructure",
    "Digital Convergence Initiative",
    "e-Governance",
    "Machine learning for false claim detection",
    "Python",
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "PostgreSQL",
  ],
  sameAs: ["https://github.com/sunilparajuli", profile.linkedin],
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personJsonLd,
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
};

export function breadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export const jsonLdScript = (data) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
