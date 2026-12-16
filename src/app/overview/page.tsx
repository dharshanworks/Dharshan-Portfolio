import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, GraduationCap, MapPin } from "lucide-react";
import OverviewShell from "@/components/OverviewShell";
import { PageTransition } from "@/components/PageTransition";
import { Tags } from "@/components/Gallery";
import { CopyEmail } from "@/components/Nav";
import { achievements, domains, profile } from "@/config/portfolio";
import { additionalProjects, projects } from "@/config/projects";
import { skillCategories } from "@/config/skills";
import { labs } from "@/config/labs";
import { meta } from "@/config/site";

export const metadata = meta(
  "/overview",
  "Portfolio Dashboard | Dharshan R",
  "Curated multidisciplinary engineering overview of Dharshan R across software engineering, AI application development, and cloud infrastructure.",
);

export default function Overview() {
  const totalProjects = projects.length + additionalProjects.length;
  const totalSkills = skillCategories.reduce((n, c) => n + c.items.length, 0);
  const completedLabs = labs.filter((l) => l.status === "Completed").length;

  return (
    <PageTransition>
      <OverviewShell>
        <section className="dash-header">
          <div className="label">Portfolio dashboard</div>
          <h1>
            {profile.name}
            <span>.</span>
          </h1>
          <p className="dash-positioning">
            {profile.positioning.join(" · ")}
          </p>
          <p className="page-lead">{profile.description}</p>
          <div className="dash-actions">
            <Link
              href="/projects"
              transitionTypes={["nav-forward"]}
              className="button primary"
            >
              Explore Projects <ArrowRight />
            </Link>
            <Link
              href="/resume"
              transitionTypes={["nav-forward"]}
              className="button"
            >
              <FileText /> Resume
            </Link>
            <Link
              href="/contact"
              transitionTypes={["nav-forward"]}
              className="button"
            >
              Contact
            </Link>
          </div>
        </section>

        <section className="dash-metrics" aria-label="Verified portfolio inventory">
          <div className="dash-stat">
            <span className="mono">Verified projects</span>
            <strong>{String(totalProjects).padStart(2, "0")}</strong>
            <p>{projects.length} full case studies & {additionalProjects.length} builds</p>
          </div>
          <div className="dash-stat">
            <span className="mono">Skill areas</span>
            <strong>{String(totalSkills).padStart(2, "0")}</strong>
            <p>Across {skillCategories.length} engineering disciplines</p>
          </div>
          <div className="dash-stat">
            <span className="mono">GitHub labs</span>
            <strong>{String(labs.length).padStart(2, "0")}</strong>
            <p>{completedLabs} completed reference repositories</p>
          </div>
          <div className="dash-stat">
            <span className="mono">Competitions</span>
            <strong>0{achievements.length}</strong>
            <p>Verified hackathon & design finishes</p>
          </div>
        </section>

        <section className="dash-section">
          <div className="dash-section-head">
            <h2>Core engineering domains</h2>
            <Link href="/skills" className="textlink">
              Full skill matrix <ArrowRight />
            </Link>
          </div>
          <div className="domain-grid">
            {domains.map((d) => (
              <article key={d.slug} className="editorial-panel">
                <div className="mono panel-kicker">{d.eyebrow}</div>
                <h3>{d.title}</h3>
                <p>{d.summary}</p>
                <ul className="clean-list">
                  {d.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Link
                  href={d.href}
                  transitionTypes={["nav-forward"]}
                  className="textlink"
                >
                  Explore specialization <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="dash-section">
          <div className="dash-section-head">
            <h2>Featured case studies</h2>
            <Link href="/projects" className="textlink">
              All {totalProjects} projects <ArrowRight />
            </Link>
          </div>
          <div className="dash-project-list">
            {projects.map((p, i) => (
              <article key={p.slug} className="dash-project-row">
                <span className="mono">0{i + 1}</span>
                <div>
                  <h3>
                    <Link
                      href={"/projects/" + p.slug}
                      transitionTypes={["nav-forward"]}
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <p>{p.summary}</p>
                  <Tags items={p.tech.slice(0, 4)} />
                </div>
                <div className="dash-row-links">
                  <Link
                    href={"/projects/" + p.slug}
                    transitionTypes={["nav-forward"]}
                    className="textlink"
                  >
                    Case study <ArrowRight />
                  </Link>
                  <a href={p.repo} className="textlink">
                    GitHub <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="dash-two-col">
          <div className="editorial-panel">
            <div className="mono panel-kicker">Academic profile</div>
            <h3>
              <GraduationCap /> {profile.degree}
            </h3>
            <p>{profile.school}</p>
            <p className="muted">Expected graduation · {profile.batch}</p>
            <Link href="/education" className="textlink">
              Education details <ArrowRight />
            </Link>
          </div>
          <div className="editorial-panel">
            <div className="mono panel-kicker">Verified accomplishments</div>
            <ul className="clean-list">
              {achievements.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong> — {a.result}
                </li>
              ))}
            </ul>
            <Link href="/achievements" className="textlink">
              View timeline <ArrowRight />
            </Link>
          </div>
        </section>

        <section className="dash-two-col">
          <div className="editorial-panel">
            <div className="mono panel-kicker">Technical labs</div>
            <h3>Hands-on Cloud & RCA Repositories</h3>
            <p>
              Documented Kubernetes incident investigations, Terraform/EKS
              reference architectures, and multi-environment Helm charts on
              GitHub.
            </p>
            <Link href="/labs" className="textlink">
              Browse {labs.length} labs <ArrowRight />
            </Link>
          </div>
          <div className="editorial-panel">
            <div className="mono panel-kicker">Connect</div>
            <h3>{profile.location}</h3>
            <p className="muted">
              Open to software engineering, AI application engineering, and
              cloud/DevOps internships or entry-level opportunities.
            </p>
            <div className="dash-actions">
              <a href={profile.github} className="textlink">
                <MapPin aria-hidden="true" className="sr-only" />
                GitHub <ArrowUpRight />
              </a>
              <a href={profile.linkedin} className="textlink">
                LinkedIn <ArrowUpRight />
              </a>
              <a href={profile.leetcode} className="textlink">
                LeetCode <ArrowUpRight />
              </a>
              {profile.email && <CopyEmail email={profile.email} />}
            </div>
          </div>
        </section>
      </OverviewShell>
    </PageTransition>
  );
}
