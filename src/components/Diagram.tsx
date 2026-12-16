"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

/** Interactive service-path explorer highlighting individual architecture hops. */
export default function Diagram({
  title,
  rows,
}: {
  title: string;
  rows: string[][];
}) {
  const [active, setActive] = useState(0);

  return (
    <section className="diagram">
      <div className="diagram-head">
        <h2>{title}</h2>
        <span className="mono" aria-live="polite">
          Path 0{active + 1} · 0{rows[active]?.length ?? 0} nodes
        </span>
      </div>
      <div className="diagram-list">
        {rows.map((row, i) => (
          <button
            key={row.join("-")}
            type="button"
            className="diagram-row"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <span className="mono diagram-index">0{i + 1}</span>
            <ol>
              {row.map((cell, j) => (
                <li key={cell}>
                  {j !== 0 && <ArrowRight />}
                  <span>{cell}</span>
                </li>
              ))}
            </ol>
          </button>
        ))}
      </div>
    </section>
  );
}
