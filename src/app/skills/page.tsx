import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import SkillsExplorer from "@/components/SkillsExplorer";
import { meta } from "@/config/site";

export const metadata = meta(
  "/skills",
  "Technical Skills | Dharshan R",
  "Searchable engineering skills matrix across programming, AI engineering, AI security, full-stack web, AWS cloud, DevOps, and testing.",
);

export default function SkillsPage() {
  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Verified capabilities"
          title="Technical"
          accent="Skills."
          lead="Organized by engineering discipline and honest experience classification — linked directly to the real projects and repositories where each technology was applied."
          actions={
            <>
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                Projects Using These <ArrowRight />
              </Link>
              <Link href="/labs" className="button">
                Technical Labs
              </Link>
            </>
          }
        />

        <Suspense fallback={<p className="mono">Loading skills matrix…</p>}>
          <SkillsExplorer />
        </Suspense>
      </article>
    </PageTransition>
  );
}
