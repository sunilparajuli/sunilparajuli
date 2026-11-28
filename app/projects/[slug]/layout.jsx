import jsonData from "@/json/data.json";
import { pageMetadata, absoluteUrl, personId, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const find = (slug) => jsonData.Projects.find((item) => item.slug === slug && item.show);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return pageMetadata(project.title, project.desc[0], `/projects/${project.slug}`, {
    type: "article",
    keywords: project.tech,
  });
}

export default async function Layout({ children, params }) {
  const { slug } = await params;
  const project = find(slug);
  const path = `/projects/${slug}`;
  const data = project && {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${absoluteUrl(path)}#work`,
        name: project.title,
        headline: project.title,
        description: project.desc[0],
        abstract: project.desc.join(" "),
        url: absoluteUrl(path),
        dateCreated: project.year,
        keywords: project.tech.join(", "),
        creator: { "@id": personId },
        author: { "@id": personId },
      },
      breadcrumbJsonLd([
        ["Home", "/"],
        ["Projects", "/projects"],
        [project.title, path],
      ]),
    ],
  };
  return (
    <>
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(data)} />}
      {children}
    </>
  );
}
