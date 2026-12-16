import ProjectsExplorer from "@/components/ProjectsExplorer";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { meta } from "@/config/site";

export const metadata = meta(
  "/projects",
  "Engineering projects | Dharshan R",
  "Explore AI safety evaluation, full-stack software, document RAG, cloud delivery, and hackathon projects by Dharshan R.",
);

export default function Projects() {
  return (
    <PageTransition>
      <section className="wrap space inner">
        <PageHero
          eyebrow="Engineering portfolio"
          title="Projects"
          lead="Full-stack case studies, AI safety systems, cloud-native deployments, Java OOP applications, and competition builds."
          backHref="/"
          backLabel="Home"
        />
        <ProjectsExplorer />
      </section>
    </PageTransition>
  );
}
