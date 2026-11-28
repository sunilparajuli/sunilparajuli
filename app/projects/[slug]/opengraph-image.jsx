import data from "@/json/data.json";
import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Project by Sunil Parajuli";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return data.Projects.filter((p) => p.show).map((p) => ({ slug: p.slug }));
}

export default function Image({ params }) {
  const p = data.Projects.find((x) => x.slug === params.slug && x.show);
  return renderOgImage({
    eyebrow: p ? `Selected work · ${p.year}` : "Selected work",
    title: p ? p.title : "Selected work",
    subtitle: null,
    footer: p ? p.tech.slice(0, 4).join(" · ") : "Sunil Parajuli",
  });
}
