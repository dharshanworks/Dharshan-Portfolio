"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  additionalProjects,
  projectFilters,
  projects,
  type ProjectCategory,
} from "@/config/projects";
import Gallery, { Tags } from "./Gallery";

/** Multi-category project filter covering flagship case studies and additional builds. */
export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<"All Projects" | ProjectCategory>(
    "All Projects",
  );

  const matchingFlagship = projects.filter(
    (p) => filter === "All Projects" || p.categories.includes(filter),
  );
  const matchingAdditional = additionalProjects.filter(
    (p) => filter === "All Projects" || p.categories.includes(filter),
  );

  const totalMatches = matchingFlagship.length + matchingAdditional.length;

  return (
    <div className="projects-explorer">
      <div className="filter-panel" aria-label="Filter projects by discipline">
        <div className="filter-group" role="group" aria-label="Project categories">
          <span className="mono">Discipline</span>
          <div className="filter-pills">
            {projectFilters.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-pill"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mono result-count" aria-live="polite">
        Showing {totalMatches} project{totalMatches === 1 ? "" : "s"} in {filter}
      </div>

      {matchingFlagship.length > 0 && <Gallery items={matchingFlagship} />}

      {matchingAdditional.length > 0 && (
        <section className="additional-projects">
          <div className="label">Additional software, AI & hackathon builds</div>
          <h2>More verified work<span>.</span></h2>
          <div className="domain-grid">
            {matchingAdditional.map((item) => (
              <article
                key={item.slug}
                id={item.slug}
                className="editorial-panel"
              >
                <div className="panel-top">
                  <span className="mono panel-kicker">{item.subtitle}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <ul className="clean-list">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Tags items={item.tech} />
                <div className="flex flex-wrap gap-6">
                  {item.repo && (
                    <a href={item.repo} className="textlink">
                      GitHub <ArrowUpRight />
                    </a>
                  )}
                  {item.demo && (
                    <a href={item.demo} className="textlink">
                      Live demo <ArrowUpRight />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
