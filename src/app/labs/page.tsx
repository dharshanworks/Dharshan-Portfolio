import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import LabsClient from "@/components/LabsClient";
import { labs } from "@/config/labs";
import { meta } from "@/config/site";

export const metadata = meta(
  "/labs",
  "Technical Labs | Dharshan R",
  "Verified GitHub repositories covering AWS DevOps Handbook, Terraform EKS platforms, Helm charts, and Kubernetes incident investigations.",
);

export default function LabsPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="GitHub repositories & RCA"
          title="Technical"
          accent="Labs."
          lead={`A curated directory of ${labs.length} verified public repositories on github.com/dharshanworks — organized across reference architectures, Kubernetes incident investigations, and learning resources.`}
          actions={
            <Link
              href="/cloud-devops"
              transitionTypes={["nav-forward"]}
              className="button primary"
            >
              Cloud & DevOps Overview <ArrowRight />
            </Link>
          }
        />

        <LabsClient />
      </article>
    </PageTransition>
  );
}
