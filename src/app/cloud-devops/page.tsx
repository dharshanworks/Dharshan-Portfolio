import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import Diagram from "@/components/Diagram";
import Trace from "@/components/Trace";
import { projects } from "@/config/projects";
import { labs } from "@/config/labs";
import { meta } from "@/config/site";

export const metadata = meta(
  "/cloud-devops",
  "Cloud Computing & DevOps | Dharshan R",
  "AWS infrastructure, Terraform, Docker, Kubernetes on Amazon EKS, Jenkins, GitHub Actions, Argo CD GitOps, and observability by Dharshan R.",
);

export default function CloudDevOpsPage() {
  const agentShield = projects.find((p) => p.slug === "agentshield")!;
  const cloudCart = projects.find((p) => p.slug === "cloudcart")!;
  const handbook = labs.find((l) => l.slug === "aws-devops-handbook")!;
  const eksPlatform = labs.find((l) => l.slug === "production-eks-platform")!;

  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Specialization · 03"
          title="Cloud Infrastructure"
          accent="& DevOps."
          lead="Provisioning AWS environments with Terraform, shipping containers to ECS Fargate and Amazon EKS, automating GitOps rollouts with Argo CD, and troubleshooting production-style outages."
          actions={
            <>
              <Link
                href="/projects/cloudcart"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                CloudCart EKS Study <ArrowRight />
              </Link>
              <Link
                href="/labs"
                transitionTypes={["nav-forward"]}
                className="button"
              >
                Technical Labs
              </Link>
            </>
          }
        />

        <dl className="scope-strip">
          <div>
            <dt className="mono">AWS & IaC</dt>
            <dd>ECS Fargate, EKS, ECR, S3, CloudFront, RDS, ALB, Terraform</dd>
          </div>
          <div>
            <dt className="mono">Delivery & GitOps</dt>
            <dd>GitHub Actions, Jenkins, Argo CD, Docker, Helm, Trivy / SonarQube</dd>
          </div>
          <div>
            <dt className="mono">Observability & RCA</dt>
            <dd>Prometheus, Grafana, Loki, Alloy, ELK Stack, Tempo tracing</dd>
          </div>
        </dl>

        <Diagram
          title="AgentShield — AWS Staging Architecture (Mumbai)"
          rows={agentShield.architecture}
        />

        <div className="story">
          <div className="label">Staging vs. Production</div>
          <div>
            <h2>Clear separation of operational readiness</h2>
            <p>{agentShield.contribution}</p>
          </div>
        </div>

        <Trace variant="cloudcart" />

        <Diagram
          title="CloudCart — Amazon EKS GitOps & Observability Architecture"
          rows={cloudCart.architecture}
        />

        <section className="dash-section">
          <div className="dash-section-head">
            <h2>Reference DevOps & Kubernetes architectures</h2>
            <Link href="/labs" className="textlink">
              All {labs.length} labs <ArrowRight />
            </Link>
          </div>
          <div className="domain-grid">
            {[handbook, eksPlatform].map((item) => (
              <article key={item.slug} className="editorial-panel">
                <div className="mono panel-kicker">{item.domain}</div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <a href={item.repo} className="textlink">
                  View repository <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
