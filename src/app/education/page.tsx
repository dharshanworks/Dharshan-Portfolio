import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { profile } from "@/config/portfolio";
import { meta } from "@/config/site";

export const metadata = meta(
  "/education",
  "Education | Dharshan R",
  "Academic profile of Dharshan R, B.Tech Information Technology student at Sri Shakthi Institute of Engineering and Technology, Coimbatore (Batch of 2027).",
);

const journey = [
  {
    phase: "Core Programming & Relational Systems",
    summary:
      "Built foundational problem-solving and software design skills in Java and Python—progressing into layered MVC/DAO architectures with JDBC and MySQL (Hospital Management System) and data-structures practice.",
  },
  {
    phase: "Full-Stack Web & Testing Practices",
    summary:
      "Expanded into React, Next.js, FastAPI, REST APIs, and responsive CSS engineering, adding unit and browser validation via pytest, Vitest, and Playwright.",
  },
  {
    phase: "Cloud Infrastructure & Kubernetes Operations",
    summary:
      "Built end-to-end AWS delivery workflows with Docker, ECR, EKS, ECS Fargate, Terraform, GitHub Actions, Jenkins, Argo CD GitOps, and incident root-cause investigations.",
  },
  {
    phase: "AI Application Engineering & Release Safety",
    summary:
      "Applied backend and infrastructure rigor to LLM applications—combining RAG with FAISS/Kafka (AI KnowledgeOps), multi-agent voice workflows, and deterministic safety evaluation (AgentShield).",
  },
];

export default function EducationPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Academic profile"
          title="Education"
          accent="& Learning."
          lead={`${profile.degree} at ${profile.school} — graduating in ${profile.batch}.`}
          actions={
            <>
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                Applied Projects <ArrowRight />
              </Link>
              <Link href="/resume" className="button">
                Resume
              </Link>
            </>
          }
        />

        <section className="editorial-panel" style={{ marginBottom: 48 }}>
          <div className="education" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <GraduationCap />
            <div>
              <div className="mono panel-kicker">Undergraduate degree</div>
              <h2 style={{ fontSize: "clamp(24px, 2.4vw, 36px)", margin: "6px 0" }}>
                {profile.degree}
              </h2>
              <p>{profile.school}</p>
              <p className="muted" style={{ marginTop: 6 }}>
                Expected Graduation: {profile.batch} · {profile.location}
              </p>
              <p className="muted" style={{ marginTop: 12, fontSize: 14 }}>
                {profile.cgpaNote}
              </p>
            </div>
          </div>
        </section>

        <section className="dash-section">
          <h2>Engineering learning progression</h2>
          <div className="domain-grid">
            {journey.map((step, i) => (
              <article key={step.phase} className="editorial-panel">
                <div className="mono panel-kicker">Stage 0{i + 1}</div>
                <h3>{step.phase}</h3>
                <p>{step.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
