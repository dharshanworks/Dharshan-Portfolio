import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";
import { profile as p, achievements } from "@/config/portfolio";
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
            sameAs: [p.github, p.linkedin],
            affiliation: { "@type": "CollegeOrUniversity", name: p.school },
            description: p.bio,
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
              <span>
                the <em>Cloud.</em>
              </span>
            </h1>
            <p className="lead">
              <strong>{p.role}</strong> building reliable infrastructure and
              automating software delivery.
            </p>
            <div className="cta">
              <Link href="#projects" className="button primary">
                Explore My Work
                <ArrowDownRight />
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
            From code
            <br />
            to <em>cloud.</em>
          </h2>
          <div>
            <p>{p.bio}</p>
            <p className="muted">
              My projects are how I learn. I follow a change through its tests,
              deployment, and monitoring to understand where a system can fail.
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
          </div>
        </div>
      </section>
      <Workflow />
      <section id="projects" className="wrap space">
        <div className="label">Selected work</div>
        <div className="title-row">
          <h2>
            Projects<span>.</span>
          </h2>
          <Link
            className="textlink"
            href="/projects"
            transitionTypes={["nav-forward"]}
          >
            All projects
            <ArrowUpRight />
          </Link>
        </div>
        <Gallery />
      </section>
      <section id="skills" className="skills">
        <div className="wrap space">
          <div className="label">Skills</div>
          <h2>
            Technical expertise<span>.</span>
          </h2>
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
        <h2>
          Achievements<span>.</span>
        </h2>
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
