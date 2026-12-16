"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  labs,
  labStatuses,
  labDomains,
  type LabStatus,
  type LabDomain,
} from "@/config/labs";
import { Tags } from "./Gallery";

/** Filterable catalog of verified GitHub technical labs and investigation repos. */
export default function LabsClient() {
  const [status, setStatus] = useState<"All" | LabStatus>("All");
  const [domain, setDomain] = useState<"All" | LabDomain>("All");

  const filtered = labs.filter(
    (item) =>
      (status === "All" || item.status === status) &&
      (domain === "All" || item.domain === domain),
  );

  return (
    <div className="labs-explorer">
      <div className="filter-panel" aria-label="Filter labs">
        <div className="filter-group" role="group" aria-label="Lab status">
          <span className="mono">Status</span>
          <div className="filter-pills">
            {labStatuses.map((s) => (
              <button
                key={s}
                type="button"
                className="filter-pill"
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group" role="group" aria-label="Lab domain">
          <span className="mono">Domain</span>
          <div className="filter-pills">
            {labDomains.map((d) => (
              <button
                key={d}
                type="button"
                className="filter-pill"
                aria-pressed={domain === d}
                onClick={() => setDomain(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mono result-count" aria-live="polite">
        Showing {filtered.length} of {labs.length} verified repositories
      </div>

      <div className="labs-grid">
        {filtered.map((item) => (
          <article key={item.slug} className="editorial-panel">
            <div className="panel-top">
              <span className="mono panel-kicker">{item.domain}</span>
              <span className="status-chip" data-status={item.status}>
                {item.status}
              </span>
            </div>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <Tags items={item.tags} />
            <a href={item.repo} className="textlink">
              View repository <ArrowUpRight />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
