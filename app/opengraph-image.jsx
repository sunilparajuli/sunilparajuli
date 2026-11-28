import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Sunil Parajuli, Solution Architect for social protection and digital health";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
