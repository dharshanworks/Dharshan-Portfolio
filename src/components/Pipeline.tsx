"use client";
import { useState } from "react";
import { FileText, Database, MessagesSquare } from "lucide-react";
const nodes = [
  ["PDF", "Kafka consumer extracts text"],
  ["FAISS", "Search the document index"],
  ["Groq", "Generate a contextual answer"],
];
export default function Pipeline() {
  const [selected, set] = useState(1);
  return (
    <div className="pipeline">
      <div>
        {[FileText, Database, MessagesSquare].map((Icon, i) => (
          <button key={i} onClick={() => set(i)} aria-pressed={selected === i}>
            <span>
              <Icon />
            </span>
            {nodes[i][0]}
          </button>
        ))}
      </div>
      <p aria-live="polite">{nodes[selected][1]}</p>
    </div>
  );
}
