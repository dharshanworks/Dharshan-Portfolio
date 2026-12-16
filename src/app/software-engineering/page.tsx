import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { Tags } from "@/components/Gallery";
import { additionalProjects, projects } from "@/config/projects";
import { meta } from "@/config/site";

export const metadata = meta(
  "/software-engineering",
  "Software Engineering | Dharshan R",
  "Full-stack software engineering, Java OOP & JDBC systems, Python FastAPI services, and React/Next.js frontend builds by Dharshan R.",
);

export default function SoftwareEngineeringPage() {
  const hms = additionalProjects.find(
    (p) => p.slug === "hospital-management-system",
  )!;
  const pixel = additionalProjects.find((p) => p.slug === "pixel-to-page")!;
  const weather = additionalProjects.find(
    (p) => p.slug === "weather-application",
  )!;
  const agentShield = projects.find((p) => p.slug === "agentshield")!;
  const knowledgeOps = projects.find((p) => p.slug === "ai-knowledgeops")!;
  const cloudCart = projects.find((p) => p.slug === "cloudcart")!;

  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Specialization · 02"
          title="Software Engineering"
          accent="& Web Systems."
          lead="Writing modular Java and Python backends, clean REST and WebSocket contracts, responsive React and Next.js interfaces, and automated test suites."
          actions={
            <>
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                Explore All Builds <ArrowRight />
              </Link>
              <Link href="/skills?category=programming" className="button">
                Programming & Testing Skills
              </Link>
            </>
          }
        />

        <dl className="scope-strip">
          <div>
            <dt className="mono">Core languages</dt>
            <dd>Java, Python, JavaScript, TypeScript, HTML, CSS, SQL</dd>
          </div>
          <div>
            <dt className="mono">Frameworks & data</dt>
            <dd>React, Next.js, Vite, Tailwind CSS, FastAPI, Express, MySQL, PostgreSQL</dd>
          </div>
          <div>
            <dt className="mono">Verification</dt>
            <dd>pytest, Vitest, Playwright multi-viewport & axe WCAG tests</dd>
          </div>
        </dl>

        <section className="dash-section">
          <h2>Core software & full-stack builds</h2>
          <div className="domain-grid">
            <article className="editorial-panel">
              <div className="mono panel-kicker">Java · OOP · JDBC</div>
              <h3>{hms.name}</h3>
              <p>{hms.summary}</p>
              <ul className="clean-list">
                {hms.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <Tags items={hms.tech} />
              {hms.repo && (
                <a href={hms.repo} className="textlink">
                  Repository <ArrowUpRight />
                </a>
              )}
            </article>

            <article className="editorial-panel">
              <div className="mono panel-kicker">React · FastAPI · CI</div>
              <h3>{agentShield.name} Frontend & CI</h3>
              <p>
                Built the multi-workspace evaluation interface and automated
                CI validation workflows alongside the Python FastAPI safety
                gate backend.
              </p>
              <Tags items={["React", "Vite", "FastAPI", "Vitest", "pytest"]} />
              <Link
                href="/projects/agentshield"
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Case study <ArrowRight />
              </Link>
            </article>

            <article className="editorial-panel">
              <div className="mono panel-kicker">React · FastAPI · Kafka</div>
              <h3>{knowledgeOps.name}</h3>
              <p>{knowledgeOps.summary}</p>
              <Tags items={["React", "FastAPI", "PostgreSQL", "Redis", "Kafka"]} />
              <Link
                href="/projects/ai-knowledgeops"
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Case study <ArrowRight />
              </Link>
            </article>

            <article className="editorial-panel">
              <div className="mono panel-kicker">React · Express · MongoDB</div>
              <h3>{cloudCart.name}</h3>
              <p>{cloudCart.summary}</p>
              <Tags items={["React", "Express", "Node.js", "MongoDB Atlas"]} />
              <Link
                href="/projects/cloudcart"
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Case study <ArrowRight />
              </Link>
            </article>

            <article className="editorial-panel">
              <div className="mono panel-kicker">{pixel.achievement}</div>
              <h3>{pixel.name}</h3>
              <p>{pixel.summary}</p>
              <Tags items={pixel.tech} />
              {pixel.demo && (
                <a href={pixel.demo} className="textlink">
                  Live demo <ArrowUpRight />
                </a>
              )}
            </article>

            <article className="editorial-panel">
              <div className="mono panel-kicker">{weather.achievement}</div>
              <h3>{weather.name}</h3>
              <p>{weather.summary}</p>
              <Tags items={weather.tech} />
              {weather.demo && (
                <a href={weather.demo} className="textlink">
                  Live demo <ArrowUpRight />
                </a>
              )}
            </article>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
