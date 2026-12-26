import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("About", "About Sunil Parajuli: solution architect and social protection specialist in Kathmandu. Experience with Social Security Fund Nepal, ILO and GIZ, plus education and e-Governance research.", "/about", { type: "profile", keywords: ["Sunil Parajuli experience", "Sunil Parajuli profile"] });
export default function Layout({ children }) {
  return <>{children}<Footer /></>;
}
