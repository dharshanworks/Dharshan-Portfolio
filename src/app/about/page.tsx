import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { domains, profile } from "@/config/portfolio";
import { meta } from "@/config/site";

export const metadata = meta(
  "/about",
  "About | Dharshan R",
  "Personal profile and multidisciplinary engineering focus of Dharshan R across software development, AI applications, and cloud infrastructure.",
);

export default function AboutPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="About me"
          title="Building across code, AI,"
          accent="and cloud."
          lead={profile.description}
          actions={
            <>
              <Link
                href="/overview"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                Open Dashboard <ArrowRight />
              </Link>
              <Link
                href="/resume"
                transitionTypes={["nav-forward"]}
                className="button"
              >
                Resume
              </Link>
            </>
          }
        />

        <div className="story">
          <div className="label">Engineering perspective</div>
          <div>
            <h2>From application logic to reliable production workflows.</h2>
            <p>{profile.bio}</p>
            <p>
              Rather than treating software development, AI engineering, and
              cloud operations as separate silos, I study how they connect in
              real systems: writing modular Java, Python, and React interfaces,
              wrapping LLM calls with deterministic validation, and automating
              how those workloads ship to AWS and Kubernetes.
            </p>
          </div>
        </div>

        <section className="dash-section">
          <h2>Three interconnected focus areas</h2>
          <div className="domain-grid">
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
                  Explore {d.title.split(" ")[0]} <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="story">
          <div className="label">Academic foundation</div>
          <div className="education" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <GraduationCap />
            <div>
              <strong>
                {profile.degree} · Batch of {profile.batch}
              </strong>
              <p>{profile.school}</p>
              <p className="muted" style={{ marginTop: 8 }}>
                <MapPin style={{ display: "inline", width: "1em", height: "1em" }} />{" "}
                {profile.location}
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                <Link href="/education" className="textlink">
                  Academic profile <ArrowRight />
                </Link>
                <a href={profile.github} className="textlink">
                  GitHub <ArrowUpRight />
                </a>
                <a href={profile.linkedin} className="textlink">
                  LinkedIn <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
