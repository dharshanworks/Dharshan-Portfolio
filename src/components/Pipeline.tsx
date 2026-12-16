"use client";
import { useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { FileText, Database, MessagesSquare } from "lucide-react";
import { useReducedMotion } from "./useReducedMotion";

const nodes = [
  ["PDF", "Kafka consumer extracts text"],
  ["FAISS", "Search the document index"],
  ["Groq", "Generate a contextual answer"],
];

export default function Pipeline() {
  const [selected, set] = useState(1);
  const reduced = useReducedMotion();
  return (
    <div className="pipeline">
      <div
        className="pipeline-nodes"
        style={{ "--progress": selected / (nodes.length - 1) } as CSSProperties}
      >
        <span className="pipeline-rail" aria-hidden="true">
          <span className="pipeline-fill" />
          <span key={selected} className="pipeline-pulse" />
        </span>
        {[FileText, Database, MessagesSquare].map((Icon, i) => (
          <button
            key={i}
            onClick={() => set(i)}
            aria-pressed={selected === i}
            data-complete={i <= selected}
          >
            <span>
              <Icon />
            </span>
            {nodes[i][0]}
          </button>
        ))}
      </div>
      <motion.p
        aria-live="polite"
        key={selected}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        {nodes[selected][1]}
      </motion.p>
    </div>
  );
}
