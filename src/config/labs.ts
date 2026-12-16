import { profile } from "./portfolio";

export type LabStatus = "Completed" | "Active experiments" | "Learning resources";

export type LabDomain =
  | "AWS & Terraform"
  | "Kubernetes & GitOps"
  | "Observability & Incident RCA"
  | "AI & Software Engineering";

export type LabEntry = {
  slug: string;
  name: string;
  status: LabStatus;
  domain: LabDomain;
  summary: string;
  repo: string;
  tags: string[];
};

export const labStatuses: ("All" | LabStatus)[] = [
  "All",
  "Completed",
  "Active experiments",
  "Learning resources",
];

export const labDomains: ("All" | LabDomain)[] = [
  "All",
  "AWS & Terraform",
  "Kubernetes & GitOps",
  "Observability & Incident RCA",
  "AI & Software Engineering",
];

export const labs: LabEntry[] = [
  {
    slug: "aws-devops-handbook",
    name: "AWS DevOps Handbook",
    status: "Completed",
    domain: "AWS & Terraform",
    summary:
      "End-to-end AWS reference workflow implementing Docker, Amazon ECR, GitHub Actions CI/CD, Argo CD GitOps, Amazon EKS rolling updates, ALB ingress, and Prometheus/Grafana/Loki observability.",
    repo: profile.github + "/AWS-DevOps-Handbook",
    tags: ["AWS", "EKS", "ECR", "GitHub Actions", "Argo CD", "Prometheus", "Loki"],
  },
  {
    slug: "production-eks-platform",
    name: "Production EKS Platform",
    status: "Completed",
    domain: "AWS & Terraform",
    summary:
      "Multi-environment VPC and Amazon EKS infrastructure provisioned with Terraform and Terragrunt, configuring OIDC/IRSA, Metrics Server, and Cluster Autoscaler.",
    repo: profile.github + "/Production-EKS-Platform",
    tags: ["Terraform", "Terragrunt", "Amazon EKS", "VPC", "IRSA", "Autoscaler"],
  },
  {
    slug: "cloudcart-gitops",
    name: "CloudCart GitOps Manifests",
    status: "Completed",
    domain: "Kubernetes & GitOps",
    summary:
      "Declarative Kubernetes manifests repository driving automated Argo CD synchronization, image tag updates, self-healing, and rollbacks for CloudCart on EKS.",
    repo: profile.github + "/CloudCart-GitOps",
    tags: ["Argo CD", "Kubernetes", "GitOps", "EKS"],
  },
  {
    slug: "helm-chart-engineering",
    name: "Helm Chart Engineering",
    status: "Completed",
    domain: "Kubernetes & GitOps",
    summary:
      "Reusable Helm v3 chart supporting Development, QA, and Production values files with ConfigMaps, Secrets, Ingress, and Horizontal Pod Autoscaler templates.",
    repo: profile.github + "/Helm-Chart-Engineering",
    tags: ["Helm", "Kubernetes", "HPA", "YAML"],
  },
  {
    slug: "crashloopbackoff-investigation",
    name: "CrashLoopBackOff Investigation",
    status: "Active experiments",
    domain: "Observability & Incident RCA",
    summary:
      "Reproduced and diagnosed a payment-service CrashLoopBackOff on EKS by separating DNS, Kubernetes Secret checks, and PostgreSQL StatefulSet outage logs.",
    repo: profile.github + "/CrashLoopBackOff-Investigation",
    tags: ["Kubernetes", "kubectl", "Helm", "PostgreSQL", "RCA"],
  },
  {
    slug: "distributed-tracing-investigation",
    name: "Distributed Tracing Investigation",
    status: "Active experiments",
    domain: "Observability & Incident RCA",
    summary:
      "Correlated Grafana 95th-percentile latency metrics, Prometheus request counts, and Tempo service spans to isolate a 4.2s payment-service bottleneck.",
    repo: profile.github + "/Distributed-Tracing-Investigation",
    tags: ["Prometheus", "Grafana", "Tempo", "Python", "Tracing"],
  },
  {
    slug: "argocd-outofsync-incident",
    name: "Argo CD OutOfSync Production Incident",
    status: "Active experiments",
    domain: "Kubernetes & GitOps",
    summary:
      "Hands-on drift and sync failure troubleshooting across GitOps-managed Kubernetes workloads.",
    repo: profile.github + "/ArgoCD-OutOfSync-Production-Incident",
    tags: ["Argo CD", "Kubernetes", "Drift Detection"],
  },
  {
    slug: "prometheus-monitoring-failure",
    name: "Prometheus Monitoring Failure",
    status: "Active experiments",
    domain: "Observability & Incident RCA",
    summary:
      "Monitoring pipeline diagnostics identifying broken scrape targets and telemetry collection gaps.",
    repo: profile.github + "/Prometheus-Monitoring-Failure",
    tags: ["Prometheus", "Grafana", "Observability"],
  },
  {
    slug: "external-secrets-integration",
    name: "External Secrets & IRSA Access Labs",
    status: "Active experiments",
    domain: "AWS & Terraform",
    summary:
      "Practicing IAM Roles for Service Accounts (IRSA), External Secrets synchronization, and secret rotation outage recovery.",
    repo: profile.github + "/External-Secrets-Integration",
    tags: ["IAM", "IRSA", "Secrets", "EKS"],
  },
  {
    slug: "eks-node-scale-failure",
    name: "EKS Node Scale & ALB Ingress Labs",
    status: "Active experiments",
    domain: "Kubernetes & GitOps",
    summary:
      "Scheduling, node scaling, HPA tuning, Helm upgrade failures, and AWS ALB Ingress troubleshooting exercises.",
    repo: profile.github + "/EKS-Node-Scale-Failure",
    tags: ["EKS", "ALB Ingress", "HPA", "Cluster Autoscaler"],
  },
  {
    slug: "ai-call-center-copilot-lab",
    name: "AI Call Center Copilot Experiment",
    status: "Active experiments",
    domain: "AI & Software Engineering",
    summary:
      "Multi-agent conversational voice system combining Ollama LLaMA 3.1 8B, Whisper STT, Edge TTS, FastAPI WebSockets, and SQLite.",
    repo: profile.github + "/AI-call-Center-Copilot",
    tags: ["FastAPI", "Ollama", "Whisper", "WebSockets", "SQLite"],
  },
  {
    slug: "eks-terraform-github-actions",
    name: "EKS Terraform & GitHub Actions Reference",
    status: "Learning resources",
    domain: "AWS & Terraform",
    summary:
      "Reference repository documenting automated EKS cluster provisioning patterns with Terraform and GitHub Actions.",
    repo: profile.github + "/EKS-Terraform-GitHub-Actions",
    tags: ["Terraform", "GitHub Actions", "EKS"],
  },
  {
    slug: "dharshanworks-profile",
    name: "Cloud & DevOps Learning Roadmap",
    status: "Learning resources",
    domain: "AWS & Terraform",
    summary:
      "Documented learning progression across Linux, networking, AWS, Terraform, Kubernetes, and AI infrastructure.",
    repo: profile.github + "/dharshanworks",
    tags: ["Roadmap", "AWS", "Kubernetes", "AI Infra"],
  },
];
