"use client";
import { useState } from "react";
import { GitBranch, FileCheck2, ShieldCheck, Boxes } from "lucide-react";
const gate = [
  [
    "Baseline",
    "The active version answers a payment inquiry. Its response becomes the reference for comparison.",
  ],
  [
    "Candidate",
    "The new version receives the same scenario. In this example it reports success after a tool timeout.",
  ],
  [
    "Signed receipt",
    "The evidence does not confirm a successful payment. The evaluator flags the unsupported claim.",
  ],
  [
    "Block",
    "The release policy rejects the candidate. The active version stays in place.",
  ],
];
const gitops = [
  [
    "Jenkins",
    "The pipeline builds a Docker image and pushes it to Amazon ECR.",
  ],
  [
    "Git revision",
    "Jenkins records the new image reference in the deployment repository.",
  ],
  [
    "Argo CD",
    "The controller detects the change and reconciles the desired workload configuration.",
  ],
  [
    "Amazon EKS",
    "Kubernetes rolls out the updated pods. Check their health and application metrics.",
  ],
];
export default function Trace({ banking }: { banking: boolean }) {
  const [index, set] = useState(0);
  const steps = banking ? gate : gitops;
  return (
    <div className="trace">
      <div className="mono">
        {banking
          ? "Illustrative release decision"
          : "Illustrative GitOps rollout"}
      </div>
      <div className="track">
        {steps.map(([title], i) => {
          const Icon = (
            banking
              ? [GitBranch, GitBranch, FileCheck2, ShieldCheck]
              : [Boxes, GitBranch, FileCheck2, Boxes]
          )[i];
          return (
            <button
              key={title}
              onClick={() => set(i)}
              aria-pressed={i === index}
              data-past={i < index}
            >
              <Icon />
              {title}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" key={index}>
        {steps[index][1]}
      </p>
    </div>
  );
}
