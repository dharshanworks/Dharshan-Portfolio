"use client";
import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { useReducedMotion } from "./useReducedMotion";

type ScreenPair = {
  id: string;
  label: string;
  short: string;
  screens: [
    { alt: string; top: string },
    { alt: string; top: string },
  ];
};

const views: ScreenPair[] = [
  {
    id: "console",
    label: "Console & Verdict",
    short: "Console",
    screens: [
      { alt: "Agent evaluation console", top: "-15%" },
      { alt: "Release decision showing promotion denied", top: "-124%" },
    ],
  },
  {
    id: "trace",
    label: "Trace & Timeline",
    short: "Trace",
    screens: [
      {
        alt: "Trace explorer flagging critical safety regression T002",
        top: "-234%",
      },
      {
        alt: "Multi-agent observable execution timeline replay",
        top: "-344%",
      },
    ],
  },
  {
    id: "audit",
    label: "Policies & Audit",
    short: "Audit",
    screens: [
      { alt: "AgentShield release gate V2 safety policy rules", top: "-675%" },
      {
        alt: "Release audit and assurance reports with SHA-256 integrity digest",
        top: "-785%",
      },
    ],
  },
];

/** Interactive gallery of verified AgentShield staging UI views from assurance.jpg. */
export default function ConsoleScreens() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = views[active];

  return (
    <div className="art agentshield console-showcase">
      <motion.div
        className="screens"
        key={current.id}
        initial={reduced ? false : { opacity: 0.25, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        {current.screens.map((item) => (
          <div className="screen" key={item.alt}>
            <Image
              width={1636}
              height={4565}
              src="/images/assurance.jpg"
              sizes="(max-width:800px) 140vw, 75vw"
              alt={item.alt}
              style={{ top: item.top }}
            />
          </div>
        ))}
      </motion.div>
      <small className="mono">Project screenshots · {current.label}</small>
      <div
        className="controls console-tabs"
        role="group"
        aria-label="AgentShield UI views"
      >
        {views.map((view, i) => (
          <button
            key={view.id}
            type="button"
            className="console-tab"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {view.short}
          </button>
        ))}
      </div>
    </div>
  );
}
