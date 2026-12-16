"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { skillCategories, type SkillLevel } from "@/config/skills";
import { additionalProjects, projects } from "@/config/projects";

const levels: ("All Levels" | SkillLevel)[] = [
  "All Levels",
  "Hands-on experience",
  "Project experience",
  "Currently learning",
];

const projectLookup = new Map<string, { name: string; href: string }>([
  ...projects.map(
    (p) => [p.slug, { name: p.name, href: "/projects/" + p.slug }] as const,
  ),
  ...additionalProjects.map(
    (p) => [p.slug, { name: p.name, href: "/projects#" + p.slug }] as const,
  ),
]);

/** Interactive skill search, category filtering, and project cross-links. */
export default function SkillsExplorer() {
  const params = useSearchParams();
  const initialCat = params.get("category") || "all";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(
    skillCategories.some((c) => c.id === initialCat) ? initialCat : "all",
  );
  const [level, setLevel] = useState<"All Levels" | SkillLevel>("All Levels");

  const q = query.trim().toLowerCase();

  const visibleCategories = skillCategories
    .filter((cat) => category === "all" || cat.id === category)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        const matchesLevel = level === "All Levels" || item.level === level;
        const matchesQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.note.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q);
        return matchesLevel && matchesQuery;
      }),
    }))
    .filter((cat) => cat.items.length > 0);

  const count = visibleCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="skills-explorer">
      <div className="skills-toolbar">
        <div className="search-field">
          <label htmlFor="skill-search" className="mono">
            Search skills
          </label>
          <div className="search-input-wrap">
            <Search aria-hidden="true" />
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Java, FastAPI, RAG, AWS, Docker, React…"
            />
          </div>
        </div>

        <div className="filter-group" role="group" aria-label="Experience level">
          <span className="mono">Experience classification</span>
          <div className="filter-pills">
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                className="filter-pill"
                aria-pressed={level === lvl}
                onClick={() => setLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group" role="group" aria-label="Skill category">
          <span className="mono">Category</span>
          <div className="filter-pills">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="filter-pill"
                aria-pressed={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mono result-count" aria-live="polite">
        Showing {count} skill entries across {visibleCategories.length}{" "}
        {visibleCategories.length === 1 ? "category" : "categories"}
      </div>

      {visibleCategories.length === 0 ? (
        <div className="editorial-panel">
          <h3>No matching skills</h3>
          <p>
            Try clearing the search query or switching back to All Categories
            and All Levels.
          </p>
        </div>
      ) : (
        <div className="skill-groups-stack">
          {visibleCategories.map((cat) => (
            <section key={cat.id} className="skill-category-block">
              <div className="skill-cat-head">
                <h2>{cat.title}</h2>
                <p>{cat.summary}</p>
              </div>
              <div className="skill-matrix-grid">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.name} className="skill-card editorial-panel">
                      <div className="skill-card-head">
                        <span className="skill-card-title">
                          <Icon aria-hidden="true" />
                          <h3>{item.name}</h3>
                        </span>
                        <span className="level-chip" data-level={item.level}>
                          {item.level}
                        </span>
                      </div>
                      <p>{item.note}</p>
                      {item.projects.length > 0 && (
                        <div className="skill-links">
                          {item.projects.map((slug) => {
                            const ref = projectLookup.get(slug);
                            if (!ref) return null;
                            return (
                              <Link key={slug} href={ref.href} className="textlink">
                                {ref.name} <ArrowRight />
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
