"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight, Copy, Check } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { profile, sections } from "@/config/portfolio";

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
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false),
    [current, setCurrent] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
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
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  const links = sections.map((item) => (
    <Link
      key={item}
      href={
        item === "Projects" && path !== "/"
          ? "/projects"
          : "/#" + item.toLowerCase()
      }
      aria-current={current === item ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {item}
    </Link>
  ));
  return (
    <header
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
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <svg aria-hidden viewBox="0 0 40 36" width="37">
            <path
              fill="currentColor"
              d="M7 2h15a16 16 0 0 1 0 32H1l11-19h9l-6.5 11H22a8 8 0 0 0 0-16H2z"
            />
          </svg>
          {profile.name}
        </Link>
        <nav className="desktop" aria-label="Main">
          {links}
        </nav>
        <div className="actions">
          <button
            className="theme"
            aria-label="Toggle color theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Moon />
            <Sun />
          </button>
          <Link
            href="/resume"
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
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2 }}
          >
            {links}
          </motion.nav>
        )}
      </AnimatePresence>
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
