import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";
import { profile as p, achievements, domains } from "@/config/portfolio";
import { origin } from "@/config/site";
import Viewer from "@/components/three/Viewer";
import Workflow from "@/components/Workflow";
import Gallery from "@/components/Gallery";
import { skills } from "@/config/skills";
import { PageTransition } from "@/components/PageTransition";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            url: origin,
            sameAs: [p.github, p.linkedin, p.leetcode],
            affiliation: { "@type": "CollegeOrUniversity", name: p.school },
            description: p.description,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageTransition>
        <section className="intro">
          <div className="wrap hero-grid">
            <div className="copy">
              <p className="hello">
                <span /> Hi, I’m {p.name}
              </p>
              <h1>
                <span>Engineering</span>{" "}
                <span>intelligent,</span>{" "}
                <span>
                  <em>Cloud</em> systems.
                </span>
              </h1>
              <p className="lead">
                <strong>{p.role}</strong> — {p.description}
              </p>
              <div className="cta">
                <Link href="#projects" className="button primary">
                  Explore My Work
                  <ArrowDownRight />
                </Link>
                <Link
                  className="button"
                  href="/overview"
                  transitionTypes={["nav-forward"]}
                >
                  Dashboard
                  <ArrowRight />
                </Link>
                <Link
                  className="button"
                  href="/resume"
                  transitionTypes={["nav-forward"]}
                >
                  <FileText />
                  Resume
                </Link>
              </div>
              <div className="social">
                <a href={p.github} aria-label="GitHub" data-tip="GitHub">
                  <FaGithub />
                </a>
                <a href={p.linkedin} aria-label="LinkedIn" data-tip="LinkedIn">
                  <FaLinkedin />
                </a>
                <span />
                <MapPin />
                {p.location}
              </div>
            </div>
            <Viewer />
            <a href="#about" className="scroll mono">
              <ArrowDown />
              Scroll to explore
            </a>
          </div>
        </section>

        <section id="about" className="wrap space">
          <div className="label">About me</div>
          <div className="about">
            <h2>
              Code, AI,
              <br />
              to <em>cloud.</em>
            </h2>
            <div>
              <p>{p.bio}</p>
              <p className="muted">
                My projects connect software engineering, AI application
                development, and cloud delivery—following each system from
                architecture and automated tests to deployment and observability.
              </p>
              <div className="education">
                <GraduationCap />
                <div>
                  <strong>
                    {p.degree} · {p.batch}
                  </strong>
                  <p>{p.school}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-6 mt-8">
                <Link
                  href="/about"
                  transitionTypes={["nav-forward"]}
                  className="textlink"
                >
                  Full profile <ArrowRight />
                </Link>
                <Link
                  href="/education"
                  transitionTypes={["nav-forward"]}
                  className="textlink"
                >
                  Education <ArrowRight />
                </Link>
              </div>
            </div>
          </div>

          <div className="home-domains">
            {domains.map((d) => (
              <article key={d.slug} className="editorial-panel">
                <div className="mono panel-kicker">{d.eyebrow}</div>
                <h3>{d.title}</h3>
                <p>{d.summary}</p>
                <Link
                  href={d.href}
                  transitionTypes={["nav-forward"]}
                  className="textlink"
                >
                  Explore discipline <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <Workflow />

        <section id="projects" className="wrap space">
          <div className="label">Selected work</div>
          <div className="title-row">
            <h2>
              Projects<span>.</span>
            </h2>
            <div className="flex flex-wrap gap-6">
              <Link
                className="textlink"
                href="/labs"
                transitionTypes={["nav-forward"]}
              >
                Technical labs
                <ArrowUpRight />
              </Link>
              <Link
                className="textlink"
                href="/projects"
                transitionTypes={["nav-forward"]}
              >
                All projects
                <ArrowUpRight />
              </Link>
            </div>
          </div>
          <Gallery />
        </section>

        <section id="skills" className="skills">
          <div className="wrap space">
            <div className="label">Skills</div>
            <div className="title-row">
              <h2>
                Technical expertise<span>.</span>
              </h2>
              <Link
                className="textlink"
                href="/skills"
                transitionTypes={["nav-forward"]}
              >
                Full skill matrix
                <ArrowUpRight />
              </Link>
            </div>
            {skills.map(([title, items]) => (
              <div className="skill-row" key={title}>
                <h3>{title}</h3>
                <ul>
                  {items.map(([name, Icon]) => (
                    <li key={name}>
                      <Icon aria-hidden />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap space" id="achievements">
          <div className="label">Recognition</div>
          <div className="title-row">
            <h2>
              Achievements<span>.</span>
            </h2>
            <Link
              className="textlink"
              href="/achievements"
              transitionTypes={["nav-forward"]}
            >
              View timeline
              <ArrowUpRight />
            </Link>
          </div>
          {achievements.map((a) => (
            <article key={a.title} className="award">
              <strong>{a.result}</strong>
              <div>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </div>
              {a.link && (
                <a aria-label={"View " + a.title + " project"} href={a.link}>
                  <ArrowUpRight />
                </a>
              )}
            </article>
          ))}
        </section>
      </PageTransition>
    </>
  );
}
