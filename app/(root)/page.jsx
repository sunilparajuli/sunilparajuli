import Link from "next/link";
import Image from "next/image";
import SelectedWork from "@/components/SelectedWork";
import ParticleField from "@/components/home/ParticleField";
import RotatingWord from "@/components/home/RotatingWord";
import Reveal from "@/components/home/Reveal";
import { profile } from "@/data/profile";
import { getProjectCards } from "@/lib/projects";
import { pageMetadata, siteTitle, siteDescription } from "@/lib/seo";
export const metadata = pageMetadata(siteTitle, siteDescription, "/");

const steps = [
  {
    n: "I",
    title: "Understand the policy",
    text: "Start from the benefit package, the legal mandate and the people it serves: contributors, claimants, providers and administrators.",
  },
  {
    n: "II",
    title: "Design for interoperability",
    text: "Model the flows on open standards (HL7 FHIR, openHIM, DCI APIs) so registries, insurers and civil registration can talk to each other.",
  },
  {
    n: "III",
    title: "Ship and sustain",
    text: "Deliver modular, observable services that institutions can own, from contributor registration to claims adjudication.",
  },
];

function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </p>
  );
}

export default function Home() {
  const projects = getProjectCards();
  return (
    <main id="main-content" className="home">
      <Reveal />

      {/* Hero */}
      <section className="hero">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-globe" aria-hidden="true">
          <ParticleField className="hero-canvas" />
        </div>
        <div className="site-container hero-inner">
          <Eyebrow>Solution Architect · Social protection · Kathmandu</Eyebrow>
          <h1>
            <span className="block">Public systems</span>
            <span className="block">
              that <RotatingWord words={["protect", "insure", "connect", "serve"]} />
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-intro">{profile.intro}</p>
            <div className="button-row">
              <a className="pill-button large" href="#work">
                Explore my work <span aria-hidden="true">→</span>
              </a>
              <a className="pill-button outline large" href="#contact">
                Let’s talk
              </a>
            </div>
          </div>
        </div>
        <div className="metric-strip" aria-label="Highlights">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div className="marquee-track" key={k} aria-hidden={k === 1}>
                {profile.metrics.map((m) => (
                  <div className="metric" key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="section-space site-container">
        <div className="section-heading reveal">
          <Eyebrow>Areas of practice</Eyebrow>
          <h2>
            From policy
            <br />
            <em>to implementation.</em>
          </h2>
        </div>
        <div className="expertise-grid">
          {profile.expertise.map((x, i) => (
            <article key={x.title} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="section-number">0{i + 1}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="section-space approach-section">
        <div className="site-container approach-grid">
          <div className="reveal">
            <Eyebrow>Approach</Eyebrow>
            <h2>
              Three steps.
              <br />
              <em>Real coverage.</em>
            </h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="step-number">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="code-panel reveal" aria-label="Example interoperability flow">
            <div className="code-head">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>newborn-enrolment.flow</span>
              <span className="badge">
                <span className="status-dot" /> Live
              </span>
            </div>
            <pre>
              <code>
                <span className="c">{"// openCRVS → openHIM → openIMIS"}</span>
                {"\n"}
                <span className="k">on</span>
                {" birth.registered "}
                <span className="k">do</span>
                {"\n  "}
                <span className="f">validate</span>
                {"(record, "}
                <span className="s">{'"FHIR R4"'}</span>
                {")\n  "}
                <span className="f">route</span>
                {"(openHIM, "}
                <span className="s">{'"/dci/registry"'}</span>
                {")\n  "}
                <span className="f">enrol</span>
                {"(openIMIS.family, {\n    policy: "}
                <span className="s">{'"newborn"'}</span>
                {",\n    manualEntry: "}
                <span className="k">false</span>
                {"\n  })\n"}
                <span className="k">end</span>
                {"\n\n"}
                <span className="c">{"// result: coverage from day one"}</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Footprint */}
      <section className="section-space site-container footprint-grid">
        <div className="reveal">
          <Eyebrow>International footprint</Eyebrow>
          <h2>
            Local roots.
            <br />
            <em>Global practice.</em>
          </h2>
          <div className="stat-row">
            <div>
              <strong>9+</strong>
              <span>years of delivery</span>
            </div>
            <div>
              <strong>5</strong>
              <span>countries</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>institutions served</span>
            </div>
          </div>
        </div>
        <div className="footprint-panel reveal">
          <div className="panel-head">
            <span>Field engagements</span>
            <span className="badge">
              <span className="status-dot" /> Open to collaborate
            </span>
          </div>
          <ul>
            {profile.footprint.map((f) => (
              <li key={f.country}>
                <span>
                  <strong>{f.city}</strong>
                  <small>{f.country}</small>
                </span>
                <span className="mono-small">{f.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="work-section section-space">
        <div className="site-container">
          <div className="section-heading reveal">
            <Eyebrow>Selected contributions</Eyebrow>
            <h2>
              Work with
              <br />
              <em>a public purpose.</em>
            </h2>
          </div>
          <SelectedWork projects={projects} />
          <div className="center-link">
            <Link className="pill-button outline large" href="/projects">
              View all projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stack marquee */}
      <section className="stack-section" aria-label="Standards and tools">
        <div className="site-container">
          <Eyebrow>Standards & tools I work with</Eyebrow>
        </div>
        <div className="marquee slow">
          {[0, 1].map((k) => (
            <div className="marquee-track" key={k} aria-hidden={k === 1}>
              {profile.stack.map((s) => (
                <span className="stack-item" key={s}>
                  {s}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-space site-container about-grid">
        <div className="about-portrait reveal">
          <Image
            src={profile.photo}
            alt="Sunil Parajuli"
            width={400}
            height={400}
            sizes="200px"
            priority={false}
          />
          <span className="mono-small">Kathmandu, Nepal</span>
        </div>
        <div className="about-copy reveal">
          <Eyebrow>About</Eyebrow>
          <h2>
            A systems perspective.
            <br />
            <em>A public-service focus.</em>
          </h2>
          <p>
            I’m a social security and social protection professional with a background
            in computer engineering and e-Governance. My work connects institutional
            needs with the technology that supports registration, contributions,
            health insurance, and benefit delivery.
          </p>
          <p>
            My experience includes assignments with Nepal’s Social Security Fund, ILO,
            GIZ, and health-sector partners, alongside international contributions in
            Germany, Kenya, Laos, and Cameroon.
          </p>
          <ul className="timeline-compact">
            {profile.experience.map((x) => (
              <li key={x.role}>
                <span className="mono-small">{x.period}</span>
                <span>
                  <strong>{x.role}</strong>
                  <small>{x.organisation}</small>
                </span>
              </li>
            ))}
          </ul>
          <Link className="text-link" href="/about">
            Full experience & education →
          </Link>
        </div>
      </section>
    </main>
  );
}
