import data from "@/json/data.json";
import { absoluteUrl } from "@/lib/seo";
import { query, databaseConfigured } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const now = new Date();
  const pages = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...data.Projects.filter((p) => p.show).map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
  if (databaseConfigured()) {
    try {
      const posts = await query(
        "SELECT slug,updated_at FROM blog.published_posts",
      );
      pages.push(
        ...posts.map((p) => ({
          url: absoluteUrl(`/blog/${p.slug}`),
          lastModified: p.updated_at,
          changeFrequency: "monthly",
          priority: 0.6,
        })),
      );
    } catch {
      console.warn("Sitemap: blog posts could not be loaded.");
    }
  }
  return pages;
}
