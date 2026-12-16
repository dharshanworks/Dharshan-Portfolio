import { ViewTransition } from "react";
import { projects, type Project } from "@/config/projects";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Viewer from "./three/Viewer";
import Pipeline from "./Pipeline";
export function Art({
  project: p,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <div className={"art " + p.slug + (detail ? " detail" : "")}>
      {p.slug === "agentshield" && !detail ? (
        <div className="screens">
          {[
            "Agent evaluation console",
            "Release decision showing promotion denied",
          ].map((alt, i) => (
            <div className="screen" key={alt}>
              <Image
                width={1636}
                height={4565}
                src="/images/assurance.jpg"
                sizes="(max-width:800px) 140vw, 75vw"
                alt={alt}
                style={{ top: i ? "-124%" : "-15%" }}
              />
            </div>
          ))}
        </div>
      ) : p.slug === "ai-knowledgeops" ? (
        <Pipeline />
      ) : (
        <Viewer kind={p.slug === "cloudcart" ? "cloudcart" : "agentshield"} />
      )}
      <small className="mono">
        {p.slug === "agentshield" && !detail
          ? "Project screenshots"
          : "Concept illustration"}
      </small>
    </div>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export default function Gallery({ items = projects }: { items?: Project[] }) {
  return (
    <div className="gallery">
      {items.map((p, i) => (
        <article key={p.slug}>
          <Art project={p} />
          <div className="caption">
            <div className="mono">Project / 0{i + 1}</div>
            <h3>
              <Link
                href={"/projects/" + p.slug}
                transitionTypes={["nav-forward"]}
              >
                <ViewTransition
                  name={"project-title-" + p.slug}
                  share="morph"
                  default="none"
                >
                  <span className="morph-title">{p.name}</span>
                </ViewTransition>
              </Link>
            </h3>
            <p>{p.summary}</p>
            <Tags items={p.tech.slice(0, 3)} />
            <div className="flex flex-wrap gap-6">
              <Link
                href={"/projects/" + p.slug}
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Case study <ArrowRight />
              </Link>
              <a className="textlink" href={p.repo}>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
