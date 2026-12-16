"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun, Menu, X, ArrowUpRight, Copy, Check } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { profile, sections } from "@/config/portfolio";
import { useReducedMotion } from "./useReducedMotion";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <Nav />
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
function Nav() {
  const reduced = useReducedMotion();
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false),
    [current, setCurrent] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    if (reduced || typeof document.startViewTransition !== "function") {
      setTheme(next);
      return;
    }
    const root = document.documentElement;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.dataset.themeTransition = "true";
    const transition = document.startViewTransition(() => {
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      delete root.dataset.themeTransition;
      root.style.removeProperty("--vt-x");
      root.style.removeProperty("--vt-y");
    });
  };
  useEffect(() => {
    const update = () => {
      let name = "";
      for (const section of sections) {
        const element = document.getElementById(section.toLowerCase());
        if (element && element.getBoundingClientRect().top < innerHeight * 0.35)
          name = section;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
        name = "Contact";
      setCurrent(
        path.startsWith("/projects") && name !== "Contact" ? "Projects" : name,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  const links = (desktop: boolean) =>
    sections.map((item) => {
      const toProjects = item === "Projects" && path !== "/";
      return (
        <Link
          key={item}
          href={toProjects ? "/projects" : "/#" + item.toLowerCase()}
          transitionTypes={
            toProjects
              ? path.startsWith("/projects/")
                ? ["nav-back"]
                : path !== "/projects"
                  ? ["nav-forward"]
                  : undefined
              : undefined
          }
          aria-current={current === item ? "location" : undefined}
          onClick={() => setOpen(false)}
        >
          {item}
          {desktop && current === item && (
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
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link
          href="/"
          transitionTypes={path !== "/" ? ["nav-back"] : undefined}
          className="brand"
          onClick={() => setOpen(false)}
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
        </nav>
        <div className="actions">
          <button
            className="theme"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
          >
            <Moon />
            <Sun />
          </button>
          <Link
            href="/resume"
            transitionTypes={path !== "/resume" ? ["nav-forward"] : undefined}
            className="button small"
            onClick={() => setOpen(false)}
          >
            Resume <ArrowUpRight />
          </Link>
          <button
            className="menu"
            ref={trigger}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls={open ? "mobile" : undefined}
            onClick={() => setOpen(!open)}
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
