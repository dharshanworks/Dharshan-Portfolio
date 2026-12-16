"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Copy,
  Check,
  ChevronDown,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { expertiseLinks, profile, sections } from "@/config/portfolio";
import { useReducedMotion } from "./useReducedMotion";

const sectionRoutes: Record<string, string> = {
  About: "/about",
  Projects: "/projects",
  Skills: "/skills",
  Achievements: "/achievements",
  Contact: "/contact",
};

const expertisePaths = new Set([
  "/overview",
  "/skills",
  "/artificial-intelligence",
  "/software-engineering",
  "/cloud-devops",
  "/labs",
  "/education",
]);

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      {children}
    </MotionConfig>
  );
}

function Nav() {
  const reduced = useReducedMotion();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [current, setCurrent] = useState("");

  const trigger = useRef<HTMLButtonElement>(null);
  const expTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      if (path !== "/") {
        if (path === "/overview") setCurrent("Overview");
        else if (path === "/about") setCurrent("About");
        else if (path.startsWith("/projects")) setCurrent("Projects");
        else if (path === "/skills") setCurrent("Skills");
        else if (path === "/achievements") setCurrent("Achievements");
        else if (path === "/contact") setCurrent("Contact");
        else setCurrent("");
        return;
      }
      let name = "";
      for (const section of sections) {
        const element = document.getElementById(section.toLowerCase());
        if (element && element.getBoundingClientRect().top < innerHeight * 0.35)
          name = section;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
        name = "Contact";
      setCurrent(name);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  const closeMenus = () => {
    setOpen(false);
    setExpOpen(false);
  };

  const links = (desktop: boolean) => {
    const items = desktop ? ["Overview", ...sections] : sections;
    return items.map((item) => {
      const isOverview = item === "Overview";
      const href = isOverview
        ? "/overview"
        : path === "/"
          ? "/#" + item.toLowerCase()
          : sectionRoutes[item];
      const active = current === item;
      const forward = path === "/" && isOverview;
      const back = path !== "/" && !isOverview && href === "/";

      return (
        <Link
          key={item}
          href={href}
          transitionTypes={forward ? ["nav-forward"] : back ? ["nav-back"] : undefined}
          aria-current={active ? "location" : undefined}
          onClick={closeMenus}
        >
          {item}
          {desktop && active && (
            <motion.span
              aria-hidden="true"
              className="active-line"
              layoutId={reduced ? undefined : "section-indicator"}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </Link>
      );
    });
  };

  const isExpertiseRoute = expertisePaths.has(path);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (expOpen) {
            setExpOpen(false);
            expTrigger.current?.focus();
          } else if (open) {
            setOpen(false);
            trigger.current?.focus();
          }
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) closeMenus();
      }}
    >
      <div className="wrap bar">
        <Link
          href="/"
          transitionTypes={path !== "/" ? ["nav-back"] : undefined}
          className="brand"
          onClick={closeMenus}
        >
          <svg aria-hidden viewBox="0 0 40 36" width="37">
            <path
              fill="currentColor"
              d="M7 2h15a16 16 0 0 1 0 32H1l11-19h9l-6.5 11H22a8 8 0 0 0 0-16H2z"
            />
          </svg>
          {profile.name}
        </Link>
        <nav className="desktop" aria-label="Main">
          {links(true)}
          <div className="nav-dropdown">
            <button
              ref={expTrigger}
              type="button"
              className="nav-drop-btn"
              aria-expanded={expOpen}
              aria-haspopup="true"
              aria-controls={expOpen ? "expertise-menu" : undefined}
              data-active={isExpertiseRoute}
              onClick={() => {
                setExpOpen((v) => !v);
              }}
            >
              Expertise
              <ChevronDown className={expOpen ? "rotated" : undefined} />
            </button>
            <AnimatePresence>
              {expOpen && (
                <motion.div
                  id="expertise-menu"
                  className="nav-popover"
                  initial={reduced ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0 : 0.18 }}
                >
                  {expertiseLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      transitionTypes={["nav-forward"]}
                      aria-current={path === item.href ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.note}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
        <div className="actions">
          <Link
            href="/resume"
            transitionTypes={path !== "/resume" ? ["nav-forward"] : undefined}
            className="button small"
            onClick={closeMenus}
          >
            Resume <ArrowUpRight />
          </Link>
          <button
            className="menu"
            ref={trigger}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls={open ? "mobile" : undefined}
            onClick={() => {
              setOpen(!open);
              setExpOpen(false);
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile"
            aria-label="Mobile"
            initial={reduced ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            {links(false)}
            <div className="mobile-group">
              <div className="mono">Explore & Expertise</div>
              <div className="mobile-sublinks">
                {expertiseLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={path === item.href ? "page" : undefined}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [status, set] = useState("");
  return (
    <button
      aria-label="Copy email"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set("Copied");
        } catch {
          set("Select the address to copy manually");
        }
      }}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span role="status">{status}</span>
    </button>
  );
}
