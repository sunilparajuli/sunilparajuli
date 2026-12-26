import SelectedWork from "@/components/SelectedWork";
import { getProjectCards } from "@/lib/projects";
export default function Projects() {
  const projects = getProjectCards();
  return (
    <main id="main-content" className="site-container section-space inner-page">
      <div className="section-heading">
        <p className="eyebrow">PROJECTS & CONTRIBUTIONS</p>
        <h1 className="page-title">Systems that serve people.</h1>
        <p>
          Explore work across social security, health financing,
          interoperability, and public-sector technology.
        </p>
      </div>
      <SelectedWork projects={projects} all />
    </main>
  );
}
