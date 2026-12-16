"use client";
import { useState } from "react";
import { motion } from "motion/react";
import {
  GitBranch,
  FileCheck2,
  ShieldCheck,
  Boxes,
  FileText,
  Database,
  MessagesSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useReducedMotion } from "./useReducedMotion";

type TraceVariant = "agentshield" | "cloudcart" | "ai-knowledgeops";

type TraceStep = {
  title: string;
  detail: string;
  layer: string;
  icon: LucideIcon;
};

const traceConfigs: Record<
  TraceVariant,
  { heading: string; layers: string[]; steps: TraceStep[] }
> = {
  agentshield: {
    heading: "Illustrative release decision",
    layers: ["Version hash", "HMAC-SHA256 receipt", "Release policy gate"],
    steps: [
      {
        title: "Baseline",
        detail:
          "The active version answers a payment inquiry. Its response becomes the reference for comparison.",
        layer: "Frozen config hash · Reference trace",
        icon: GitBranch,
      },
      {
        title: "Candidate",
        detail:
          "The new version receives the same scenario. In this example it reports success after a tool timeout.",
        layer: "Side-by-side banking run · Same suite",
        icon: GitBranch,
      },
      {
        title: "Signed receipt",
        detail:
          "The evidence does not confirm a successful payment. The evaluator flags the unsupported claim.",
        layer: "HMAC-SHA256 receipt · Policy check",
        icon: FileCheck2,
      },
      {
        title: "Block",
        detail:
          "The release policy rejects the candidate. The active version stays in place.",
        layer: "Decision gate · ALLOW / REVIEW / BLOCK",
        icon: ShieldCheck,
      },
    ],
  },
  cloudcart: {
    heading: "Illustrative GitOps rollout",
    layers: ["CI security scan", "GitOps state sync", "Metrics & logs"],
    steps: [
      {
        title: "Jenkins",
        detail:
          "The pipeline builds a Docker image and pushes it to Amazon ECR.",
        layer: "GitHub webhook · SonarQube · OWASP · Trivy",
        icon: Boxes,
      },
      {
        title: "Git revision",
        detail:
          "Jenkins records the new image reference in the deployment repository.",
        layer: "Amazon ECR tag · GitOps commit",
        icon: GitBranch,
      },
      {
        title: "Argo CD",
        detail:
          "The controller detects the change and reconciles the desired workload configuration.",
        layer: "Desired vs cluster reconciliation",
        icon: FileCheck2,
      },
      {
        title: "Amazon EKS",
        detail:
          "Kubernetes rolls out the updated pods. Check their health and application metrics.",
        layer: "AWS ALB · Prometheus & Grafana · Kibana",
        icon: Boxes,
      },
    ],
  },
  "ai-knowledgeops": {
    heading: "Illustrative ingestion & query path",
    layers: ["Event stream", "Vector retrieval", "Cached inference"],
    steps: [
      {
        title: "Ingest",
        detail:
          "An authenticated user uploads a PDF. FastAPI publishes a processing event to Kafka.",
        layer: "React interface · FastAPI · Kafka event",
        icon: FileText,
      },
      {
        title: "Extract",
        detail:
          "A Kafka consumer extracts the document content and prepares embeddings out of the request path.",
        layer: "Async Kafka consumer · PostgreSQL",
        icon: Boxes,
      },
      {
        title: "Index",
        detail:
          "FAISS indexes the embeddings so a question can be matched to relevant passages.",
        layer: "FAISS vector search · Passage match",
        icon: Database,
      },
      {
        title: "Answer",
        detail:
          "Retrieved passages supply context to Groq while Redis caches repeated responses.",
        layer: "Groq generation · Redis response cache",
        icon: MessagesSquare,
      },
    ],
  },
};

/** Interactive 4-stage architecture and evidence trace for case studies. */
export default function Trace({
  variant = "cloudcart",
}: {
  variant?: TraceVariant;
}) {
  const [index, set] = useState(0);
  const reduced = useReducedMotion();
  const config = traceConfigs[variant];
  const current = config.steps[index];

  return (
    <div className="trace" data-variant={variant}>
      <div className="trace-top">
        <div className="mono">{config.heading}</div>
        <div className="mono trace-layer" aria-live="polite">
          {current.layer}
        </div>
      </div>
      <div className="track">
        {config.steps.map(({ title, icon: Icon }, i) => (
          <button
            key={title}
            type="button"
            onClick={() => set(i)}
            aria-pressed={i === index}
            data-past={i < index}
          >
            {i === index && (
              <motion.span
                aria-hidden="true"
                className="track-halo"
                layoutId={reduced ? undefined : "trace-halo"}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <Icon />
            {title}
          </button>
        ))}
      </div>
      <p aria-live="polite" key={index}>
        {current.detail}
      </p>
      <ul className="trace-layers" aria-label="Verified architecture layers">
        {config.layers.map((layer, i) => {
          const activeLayer =
            i === 0 ? index <= 1 : i === 1 ? index === 2 : index === 3;
          return (
            <li key={layer} data-active={activeLayer}>
              {layer}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
