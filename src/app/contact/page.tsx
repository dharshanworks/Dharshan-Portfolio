import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { CopyEmail } from "@/components/Nav";
import { profile } from "@/config/portfolio";
import { meta } from "@/config/site";

export const metadata = meta(
  "/contact",
  "Contact | Dharshan R",
  "Verified GitHub, LinkedIn, LeetCode, and résumé links to connect with Dharshan R.",
);

export default function ContactPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Get in touch"
          title="Let’s"
          accent="connect."
          lead="Open to Software Engineering, AI Application Engineering, and Cloud/DevOps internships, project collaborations, and technical discussions."
          actions={
            <>
              <Link
                href="/resume"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                <FileText /> View Resume
              </Link>
              <Link href="/overview" className="button">
                Portfolio Dashboard <ArrowRight />
              </Link>
            </>
          }
        />

        <section className="domain-grid">
          <article className="editorial-panel">
            <div className="mono panel-kicker">Code & engineering</div>
            <h3>GitHub</h3>
            <p>
              Explore source code, AWS/EKS labs, AgentShield, AI KnowledgeOps,
              and CloudCart repositories.
            </p>
            <a href={profile.github} className="textlink">
              github.com/dharshanworks <ArrowUpRight />
            </a>
          </article>

          <article className="editorial-panel">
            <div className="mono panel-kicker">Professional network</div>
            <h3>LinkedIn</h3>
            <p>
              Connect regarding software engineering, AI systems, or Cloud &
              DevOps opportunities.
            </p>
            <a href={profile.linkedin} className="textlink">
              linkedin.com/in/iamdharshanrt <ArrowUpRight />
            </a>
          </article>

          <article className="editorial-panel">
            <div className="mono panel-kicker">Algorithms & practice</div>
            <h3>LeetCode</h3>
            <p>
              Problem-solving and algorithmic practice alongside academic CS
              coursework.
            </p>
            <a href={profile.leetcode} className="textlink">
              leetcode.com/u/iamdharsharnt <ArrowUpRight />
            </a>
          </article>
        </section>

        <section className="story">
          <div className="label">Direct details</div>
          <div>
            <h2>Location & availability</h2>
            <p>
              <MapPin style={{ display: "inline", width: "1em", height: "1em" }} />{" "}
              {profile.location} · {profile.degree} ({profile.batch})
            </p>
            {profile.email ? (
              <div className="connect" style={{ marginTop: 20, marginBottom: 0 }}>
                <a href={"mailto:" + profile.email}>{profile.email}</a>
                <CopyEmail email={profile.email} />
              </div>
            ) : (
              <p className="muted">
                Direct email contact will appear here once an approved
                professional address is added in{" "}
                <code>src/config/portfolio.ts</code>. Meanwhile, LinkedIn and
                GitHub above are active.
              </p>
            )}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
