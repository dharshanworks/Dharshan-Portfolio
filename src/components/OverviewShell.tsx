"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { PanelLeft, X, ArrowUpRight } from "lucide-react";
import { dashboardSidebar, profile } from "@/config/portfolio";

/** Desktop sidebar and mobile navigation drawer for the /overview dashboard. */
export default function OverviewShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navList = (
    <ul className="dash-nav-list">
      {dashboardSidebar.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={path === item.href ? "page" : undefined}
            onClick={() => setDrawerOpen(false)}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="wrap space inner dash-shell">
      <div className="dash-mobile-bar">
        <button
          type="button"
          className="button small"
          aria-expanded={drawerOpen}
          aria-controls="dash-drawer"
          onClick={() => setDrawerOpen((v) => !v)}
        >
          {drawerOpen ? <X /> : <PanelLeft />}
          {drawerOpen ? "Close sections" : "Portfolio sections"}
        </button>
        <Link href="/resume" className="textlink">
          Resume <ArrowUpRight />
        </Link>
      </div>

      {drawerOpen && (
        <nav
          id="dash-drawer"
          className="dash-drawer"
          aria-label="Dashboard sections"
        >
          {navList}
        </nav>
      )}

      <aside className="dash-sidebar" aria-label="Dashboard navigation">
        <div className="dash-side-card">
          <div className="mono">Profile directory</div>
          <strong>{profile.name}</strong>
          <p>
            {profile.degree} · {profile.batch}
          </p>
        </div>
        <nav aria-label="Dashboard sections">{navList}</nav>
        <div className="dash-side-links">
          <a href={profile.github} className="textlink">
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin} className="textlink">
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </aside>

      <div className="dash-main">{children}</div>
    </div>
  );
}
