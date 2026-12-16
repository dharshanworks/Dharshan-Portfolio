"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  GitBranch,
  Workflow as Pipeline,
  TestTubeDiagonal,
  Container,
  CloudUpload,
  Activity,
} from "lucide-react";
import type { ScrollTrigger as Trigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./useReducedMotion";
const stages = [
  {
    name: "Source control",
    icon: GitBranch,
    text: "Commit a change to Git. A pull request gives reviewers a specific diff to inspect.",
  },
  {
    name: "Continuous integration",
    icon: Pipeline,
    text: "Check out the commit in a clean environment, install locked dependencies and build the application.",
  },
  {
    name: "Automated testing",
    icon: TestTubeDiagonal,
    text: "Run unit and browser checks. Stop the pipeline if expected behavior changes.",
  },
  {
    name: "Containerization",
    icon: Container,
    text: "Package the application and its runtime in a Docker image tagged with the commit.",
  },
  {
    name: "Cloud deployment",
    icon: CloudUpload,
    text: "Publish the image to a registry and roll it out to Kubernetes workloads.",
  },
  {
    name: "Monitoring and observability",
    icon: Activity,
    text: "Inspect errors, latency and resource use after rollout. Feed what you learn into the next change.",
  },
];
export default function Workflow() {
  const ref = useRef<HTMLElement>(null);
  const [active, set] = useState(0);
  const manual = useRef(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add(
          "(prefers-reduced-motion: no-preference)",
          () => {
            const update = (self: Trigger) => {
              if (manual.current) return;
              set(Math.min(5, Math.floor(self.progress * 6)));
            };
            const resetManual = () => {
              manual.current = false;
            };
            ScrollTrigger.create({
              trigger: ref.current,
              start: "top 75%",
              end: "bottom 62%",
              onUpdate: update,
              onLeave: resetManual,
              onLeaveBack: resetManual,
            });
            gsap.from(".wire", {
              scaleX: 0,
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 80%",
                end: "bottom 75%",
                scrub: true,
              },
            });
          },
          ref,
        );
        cleanup = () => mm.revert();
      },
      { rootMargin: "300px" },
    );
    observer.observe(ref.current!);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);
  return (
    <section ref={ref} className="workflow">
      <div className="wrap space">
        <div className="label">Illustrative workflow</div>
        <h2>
          From commit to cloud<span>.</span>
        </h2>
        <div className="steps">
          <div className="wire" />
          {stages.map(({ name, icon: Icon }, i) => (
            <button
              aria-pressed={i === active}
              key={name}
              data-complete={i <= active}
              onClick={() => {
                manual.current = true;
                set(i);
              }}
            >
              <span className="step-icon">
                <Icon />
                {i === active && (
                  <motion.i
                    aria-hidden="true"
                    className="step-halo"
                    layoutId={reduced ? undefined : "workflow-halo"}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </span>
              {name}
            </button>
          ))}
        </div>
        <div className="step-detail">
          <motion.div
            key={active}
            className="step-detail-body"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <b className="mono">0{active + 1} / 06</b>
            <h3>{stages[active].name}</h3>
            <p>{stages[active].text}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
