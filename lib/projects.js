import data from "@/json/data.json";

// Trimmed project cards for client components: keeps the serialized payload
// small by sending only the fields the card UI actually renders.
export function getProjectCards() {
  return data.Projects.filter((p) => p.show).map((p) => ({
    slug: p.slug,
    title: p.title,
    year: p.year,
    tech: p.tech,
    desc: p.desc.slice(0, 1),
    category: p.category,
  }));
}
