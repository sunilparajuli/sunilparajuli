import Link from "next/link";
import { profile } from "@/data/profile";
import LocalTime from "@/components/home/LocalTime";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-container">
        <div className="cta-block">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Get in touch
          </p>
          <h2>
            Ready to build better
            <br />
            <em>public systems?</em>
          </h2>
          <p>
            Advisory work, programme collaboration, or a conversation about social
            security, health financing and digital transformation.
          </p>
          <div className="button-row">
            <a className="pill-button large" href={`mailto:${profile.email}`}>
              Start a conversation <span aria-hidden="true">→</span>
            </a>
            <a
              className="pill-button outline large"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand">
              Sunil Parajuli<small>NP</small>
            </span>
            <p>Connecting social protection policy with practical digital systems.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/#expertise">Expertise</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Writing</Link>
          </div>
          <div>
            <h3>Connect</h3>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/sunilparajuli" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="/Sunil_Parajuli_CV.pdf" download>
              Curriculum vitae
            </a>
          </div>
          <div>
            <h3>Based in</h3>
            <p>{profile.location}</p>
            <p className="mono-small">
              <span className="status-dot" /> <LocalTime /> NPT
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sunil Parajuli</span>
          <span className="footer-links">
            <a href="/admin">Admin</a>
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
