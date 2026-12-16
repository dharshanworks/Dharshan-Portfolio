import Gallery from "@/components/Gallery";
import { PageTransition } from "@/components/PageTransition";
import { meta } from "@/config/site";
export const metadata = meta(
  "/projects",
  "Engineering projects | Dharshan R",
  "Explore cloud delivery, AI evaluation and document retrieval projects by Dharshan R.",
);
export default function Projects() {
  return (
    <PageTransition>
      <section className="wrap space inner">
        <div className="label">Engineering portfolio</div>
        <h1>
          Projects<span>.</span>
        </h1>
        <Gallery />
      </section>
    </PageTransition>
  );
}
