import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Projects", "Selected projects by Sunil Parajuli: Social Security Fund Nepal automation, openIMIS modernisation, openCRVS × openIMIS interoperability, OCR document verification and health insurance analysis for Lao PDR.", "/projects", { keywords: ["openIMIS projects", "social protection case studies"] });
export default function Layout({ children }) {
  return <>{children}<Footer /></>;
}
