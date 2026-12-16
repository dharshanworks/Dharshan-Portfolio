import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/** Consistent editorial page header shared across portfolio sub-pages. */
export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  backHref = "/overview",
  backLabel = "Overview",
  actions,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="page-hero">
      <Link
        href={backHref}
        transitionTypes={["nav-back"]}
        className="textlink page-back"
      >
        <ArrowLeft />
        {backLabel}
      </Link>
      <div className="label">{eyebrow}</div>
      <h1>
        {title}
        {accent ? (
          <>
            {" "}
            <span>{accent}</span>
          </>
        ) : (
          <span>.</span>
        )}
      </h1>
      <p className="page-lead">{lead}</p>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}
