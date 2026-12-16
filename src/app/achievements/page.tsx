import Link from "next/link";
import { ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { achievements } from "@/config/portfolio";
import { meta } from "@/config/site";

export const metadata = meta(
  "/achievements",
  "Achievements | Dharshan R",
  "Verified hackathon finals and engineering competition placements by Dharshan R.",
);

export default function AchievementsPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Recognition"
          title="Hackathons"
          accent="& Milestones."
          lead="Verified competition placements and finalist builds across AI safety engineering, responsive web design, and full-stack product challenges."
          actions={
            <Link
              href="/projects/agentshield"
              transitionTypes={["nav-forward"]}
              className="button primary"
            >
              Inspect AgentShield <ArrowRight />
            </Link>
          }
        />

        <section className="timeline-list" aria-label="Achievements timeline">
          {achievements.map((a, i) => (
            <article key={a.title} className="timeline-item editorial-panel">
              <div className="timeline-meta">
                <span className="mono">
                  0{i + 1} · {a.year}
                </span>
                <strong className="timeline-result">
                  <Trophy style={{ width: "1em", height: "1em" }} /> {a.result}
                </strong>
              </div>
              <div className="timeline-body">
                <h2>{a.title}</h2>
                <p className="mono panel-kicker" style={{ marginTop: 6 }}>
                  {a.context}
                </p>
                <p style={{ marginTop: 14 }}>{a.description}</p>
              </div>
              {a.link && (
                <a
                  href={a.link}
                  className="textlink"
                  aria-label={"View " + a.title + " project"}
                >
                  Open project <ArrowUpRight />
                </a>
              )}
            </article>
          ))}
        </section>
      </article>
    </PageTransition>
  );
}
