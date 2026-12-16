import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiLinux,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJenkins,
  SiArgo,
  SiPrometheus,
  SiGrafana,
  SiPython,
  SiPytest,
  SiVitest,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiHelm,
  SiThreedotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
} from "react-icons/si";
import {
  Database,
  HardDrive,
  Globe,
  Container,
  Boxes,
  Server,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Bot,
  FileSearch,
  Lock,
  Terminal,
  Code2,
  TestTube2,
  Workflow,
  Network,
} from "lucide-react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export type SkillLevel =
  | "Hands-on experience"
  | "Project experience"
  | "Currently learning";

export type SkillEntry = {
  name: string;
  icon: IconType | LucideIcon;
  level: SkillLevel;
  note: string;
  projects: string[];
};

export type SkillCategory = {
  id: string;
  title: string;
  summary: string;
  items: SkillEntry[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    summary: "Core languages used across backend services, CLI utilities, and UI code.",
    items: [
      {
        name: "Java",
        icon: FaJava,
        level: "Hands-on experience",
        note: "Object-oriented modeling, layered MVC/DAO architecture, and JDBC persistence.",
        projects: ["hospital-management-system"],
      },
      {
        name: "Python",
        icon: SiPython,
        level: "Hands-on experience",
        note: "FastAPI backends, deterministic evaluation logic, automation, and pytest suites.",
        projects: ["agentshield", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        level: "Hands-on experience",
        note: "Interactive browser applications, DOM workflows, and Express/React integration.",
        projects: ["cloudcart", "weather-application"],
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        level: "Project experience",
        note: "Strictly typed Next.js App Router UI, config schemas, and R3F scenes.",
        projects: [],
      },
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary:
      "Application-level AI engineering: LLM APIs, RAG retrieval, evaluation harnesses, and multi-agent coordination.",
    items: [
      {
        name: "LLM Integration",
        icon: Sparkles,
        level: "Project experience",
        note: "Integrating hosted and local inference providers inside typed FastAPI workflows.",
        projects: ["agentshield", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "AI Agents",
        icon: Bot,
        level: "Project experience",
        note: "Multi-agent orchestration and tool-calling pipelines evaluated against receipts.",
        projects: ["agentshield", "ai-call-center-copilot"],
      },
      {
        name: "Prompt Engineering",
        icon: Code2,
        level: "Project experience",
        note: "Structured system prompting, regression comparison, and context framing.",
        projects: ["agentshield", "ai-knowledgeops"],
      },
      {
        name: "AI Application Development",
        icon: Workflow,
        level: "Project experience",
        note: "Full-stack interfaces for evaluation consoles, document Q&A, and voice pipelines.",
        projects: ["agentshield", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "Deterministic Safety Evaluation",
        icon: ShieldCheck,
        level: "Project experience",
        note: "Comparing baseline vs. candidate agent claims against verifiable sandbox records.",
        projects: ["agentshield"],
      },
      {
        name: "Retrieval-Augmented Generation (RAG)",
        icon: FileSearch,
        level: "Project experience",
        note: "Document chunk extraction, FAISS semantic indexing, and grounded context retrieval.",
        projects: ["ai-knowledgeops"],
      },
      {
        name: "Groq & Cerebras Integration",
        icon: Network,
        level: "Project experience",
        note: "Model provider routing and latency-aware inference inside FastAPI backends.",
        projects: ["agentshield", "ai-knowledgeops"],
      },
    ],
  },
  {
    id: "ai-security",
    title: "AI Security",
    summary: "Release assurance, policy enforcement, and cryptographic traceability for AI outputs.",
    items: [
      {
        name: "Prompt Injection Detection",
        icon: ShieldCheck,
        level: "Project experience",
        note: "Policy checks detecting adversarial instruction overrides in agent runs.",
        projects: ["agentshield"],
      },
      {
        name: "Financial Hallucination Detection",
        icon: ShieldCheck,
        level: "Project experience",
        note: "Cross-checking transfer/balance claims against authoritative banking tool receipts.",
        projects: ["agentshield"],
      },
      {
        name: "Sensitive Data Leak Detection",
        icon: Lock,
        level: "Project experience",
        note: "Evaluating responses for unauthorized disclosure of credentials or private records.",
        projects: ["agentshield"],
      },
      {
        name: "Signed Evidence Verification (HMAC-SHA256)",
        icon: KeyRound,
        level: "Project experience",
        note: "Cryptographic receipt signing and SHA-256 configuration hashing for auditability.",
        projects: ["agentshield"],
      },
      {
        name: "AI Release Governance",
        icon: Workflow,
        level: "Project experience",
        note: "Automated ALLOW, REVIEW, and BLOCK promotion gating in pre-release pipelines.",
        projects: ["agentshield"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    summary: "Responsive, accessible UI architecture with React, Next.js, Tailwind CSS, and Vite.",
    items: [
      {
        name: "HTML & CSS",
        icon: SiHtml5,
        level: "Hands-on experience",
        note: "Semantic markup, responsive Grid/Flexbox layouts, and custom CSS design tokens.",
        projects: ["pixel-to-page", "weather-application"],
      },
      {
        name: "React",
        icon: SiReact,
        level: "Hands-on experience",
        note: "Component architecture, interactive consoles, dashboards, and state management.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        level: "Project experience",
        note: "App Router static generation, metadata/SEO, dynamic imports, and View Transitions.",
        projects: [],
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        level: "Hands-on experience",
        note: "Utility-first styling combined with semantic custom properties.",
        projects: ["ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "Vite",
        icon: SiVite,
        level: "Hands-on experience",
        note: "Fast frontend builds for React evaluation consoles and dashboards.",
        projects: ["agentshield", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "Responsive Web Development",
        icon: SiCss,
        level: "Hands-on experience",
        note: "Multi-viewport layouts validated across mobile, tablet, and desktop widths.",
        projects: ["pixel-to-page", "weather-application", "agentshield"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    summary: "RESTful APIs, WebSocket communication, authentication, and async worker queues.",
    items: [
      {
        name: "FastAPI",
        icon: SiFastapi,
        level: "Project experience",
        note: "Async Python APIs, JWT authentication, and evaluation/RAG orchestration.",
        projects: ["agentshield", "ai-knowledgeops", "ai-call-center-copilot"],
      },
      {
        name: "REST API Development",
        icon: Server,
        level: "Hands-on experience",
        note: "Structured endpoint contracts, request validation, and frontend-backend integration.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops", "weather-application"],
      },
      {
        name: "WebSockets & Event Streams",
        icon: Network,
        level: "Project experience",
        note: "Real-time transcript streaming and Kafka-decoupled PDF ingestion pipelines.",
        projects: ["ai-knowledgeops", "ai-call-center-copilot"],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    summary: "Relational and lightweight embedded persistence demonstrated in real projects.",
    items: [
      {
        name: "SQL",
        icon: Database,
        level: "Hands-on experience",
        note: "Schema modeling, relational queries, and CRUD data integrity.",
        projects: ["hospital-management-system", "agentshield", "ai-knowledgeops"],
      },
      {
        name: "MySQL",
        icon: SiMysql,
        level: "Project experience",
        note: "JDBC-connected relational database powering patient, billing, and RBAC tables.",
        projects: ["hospital-management-system"],
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        level: "Project experience",
        note: "Managed AWS RDS and containerized PostgreSQL storage for evaluation & RAG metadata.",
        projects: ["agentshield", "ai-knowledgeops"],
      },
      {
        name: "SQLite",
        icon: SiSqlite,
        level: "Project experience",
        note: "Embedded SQLAlchemy database for call records and local development.",
        projects: ["ai-call-center-copilot"],
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    summary: "Hands-on AWS infrastructure provisioning, compute, networking, storage, and security.",
    items: [
      {
        name: "AWS",
        icon: FaAws,
        level: "Hands-on experience",
        note: "Deploying full-stack, containerized, and static applications across AWS services.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Amazon EC2",
        icon: Server,
        level: "Hands-on experience",
        note: "Compute instances, security groups, and cluster node foundations.",
        projects: ["cloudcart"],
      },
      {
        name: "Amazon S3",
        icon: HardDrive,
        level: "Hands-on experience",
        note: "Static React frontend hosting and backup/artifact storage workflows.",
        projects: ["agentshield"],
      },
      {
        name: "Amazon CloudFront",
        icon: Globe,
        level: "Project experience",
        note: "HTTPS edge distribution fronting S3 static assets and backend API routing.",
        projects: ["agentshield"],
      },
      {
        name: "Amazon ECS Fargate",
        icon: Server,
        level: "Project experience",
        note: "Serverless container execution behind an AWS Application Load Balancer.",
        projects: ["agentshield"],
      },
      {
        name: "Amazon EKS",
        icon: Boxes,
        level: "Hands-on experience",
        note: "Managed Kubernetes clusters with IRSA, ALB Ingress, and autoscaling labs.",
        projects: ["cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Amazon ECR",
        icon: Container,
        level: "Hands-on experience",
        note: "Private container image registry with SHA-tagged CI builds.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Amazon RDS",
        icon: Database,
        level: "Project experience",
        note: "Managed PostgreSQL relational persistence in AWS staging infrastructure.",
        projects: ["agentshield"],
      },
      {
        name: "AWS Secrets Manager",
        icon: KeyRound,
        level: "Project experience",
        note: "Decoupled runtime secret injection and secret rotation failure labs.",
        projects: ["agentshield"],
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    summary: "Linux operations, containerization, Kubernetes manifests, Helm, and Terraform IaC.",
    items: [
      {
        name: "Linux",
        icon: SiLinux,
        level: "Hands-on experience",
        note: "Shell workflows, process diagnostics, networking checks, and container bases.",
        projects: ["cloudcart"],
      },
      {
        name: "Docker",
        icon: SiDocker,
        level: "Hands-on experience",
        note: "Multi-stage container builds, Compose stacks, and ECR image workflows.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Kubernetes",
        icon: SiKubernetes,
        level: "Hands-on experience",
        note: "Deployments, Services, Ingress, ConfigMaps, Secrets, HPA, and incident RCA.",
        projects: ["cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Helm",
        icon: SiHelm,
        level: "Currently learning",
        note: "Reusable multi-environment Kubernetes charts (dev/qa/prod) and upgrade rollback labs.",
        projects: ["ai-knowledgeops"],
      },
      {
        name: "Terraform",
        icon: SiTerraform,
        level: "Hands-on experience",
        note: "Declarative AWS VPC, EKS, ECS, and networking infrastructure modules.",
        projects: ["agentshield", "cloudcart"],
      },
    ],
  },
  {
    id: "cicd",
    title: "CI/CD & GitOps",
    summary: "Automated testing, image builds, and declarative Kubernetes reconciliation.",
    items: [
      {
        name: "Git & GitHub",
        icon: SiGit,
        level: "Hands-on experience",
        note: "Branch workflows, pull request reviews, and GitOps state tracking.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "GitHub Actions",
        icon: SiGithubactions,
        level: "Hands-on experience",
        note: "Automated lint, typecheck, pytest/Vitest/Playwright CI, and ECR push workflows.",
        projects: ["agentshield"],
      },
      {
        name: "Jenkins",
        icon: SiJenkins,
        level: "Project experience",
        note: "Webhook-triggered build, security scan, and GitOps manifest update pipelines.",
        projects: ["cloudcart"],
      },
      {
        name: "Argo CD",
        icon: SiArgo,
        level: "Hands-on experience",
        note: "GitOps continuous synchronization, drift detection, and OutOfSync RCA labs.",
        projects: ["cloudcart"],
      },
    ],
  },
  {
    id: "observability",
    title: "Monitoring & Observability",
    summary: "Metrics collection, dashboards, centralized logs, and trace-based latency RCA.",
    items: [
      {
        name: "Prometheus",
        icon: SiPrometheus,
        level: "Hands-on experience",
        note: "Cluster and application metric scraping, target health, and failure labs.",
        projects: ["cloudcart", "ai-knowledgeops"],
      },
      {
        name: "Grafana",
        icon: SiGrafana,
        level: "Hands-on experience",
        note: "Latency/resource dashboards and Loki/Tempo observability correlation.",
        projects: ["cloudcart", "ai-knowledgeops"],
      },
    ],
  },
  {
    id: "testing",
    title: "Software Testing",
    summary: "Unit, UI, end-to-end browser, and container security validation.",
    items: [
      {
        name: "pytest",
        icon: SiPytest,
        level: "Project experience",
        note: "Python API and safety evaluation test suites.",
        projects: ["agentshield"],
      },
      {
        name: "Vitest",
        icon: SiVitest,
        level: "Project experience",
        note: "Frontend unit and React Testing Library component validation.",
        projects: ["agentshield"],
      },
      {
        name: "Playwright",
        icon: TestTube2,
        level: "Project experience",
        note: "Multi-viewport responsive E2E, WebGL fallback, reduced-motion, and axe WCAG checks.",
        projects: [],
      },
    ],
  },
  {
    id: "creative",
    title: "Creative Development",
    summary: "Interactive motion, scroll choreography, and procedural 3D graphics in React.",
    items: [
      {
        name: "Motion for React",
        icon: Sparkles,
        level: "Project experience",
        note: "Shared-element layoutId indicators and reduced-motion-aware transitions.",
        projects: [],
      },
      {
        name: "GSAP & ScrollTrigger",
        icon: Workflow,
        level: "Project experience",
        note: "Lazy-loaded scroll-scrubbed DevOps workflow choreography.",
        projects: [],
      },
      {
        name: "Three.js & React Three Fiber",
        icon: SiThreedotjs,
        level: "Currently learning",
        note: "Procedural infrastructure dioramas, InstancedMesh packets, and adaptive DPR.",
        projects: [],
      },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    summary: "Daily editor, CLI, version control, and cluster administration workflows.",
    items: [
      {
        name: "Visual Studio Code",
        icon: Code2,
        level: "Hands-on experience",
        note: "Primary editor across Python, Java, TypeScript, and Terraform workspaces.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "GitHub",
        icon: SiGithub,
        level: "Hands-on experience",
        note: "Repository hosting, pull requests, GitHub Actions, and GitOps workflows.",
        projects: ["agentshield", "cloudcart", "ai-knowledgeops"],
      },
      {
        name: "kubectl & AWS CLI",
        icon: Terminal,
        level: "Hands-on experience",
        note: "Cluster diagnostics, pod log inspection, and EKS/AWS resource verification.",
        projects: ["cloudcart", "ai-knowledgeops"],
      },
    ],
  },
];

// Preserved tuple format for /resume compatibility.
export const skills: [string, [string, IconType | LucideIcon][]][] = [
  [
    "Cloud computing",
    [
      ["AWS", FaAws],
      ["S3", HardDrive],
      ["CloudFront", Globe],
      ["ECS Fargate", Server],
      ["ECR", Container],
      ["EKS", Boxes],
      ["RDS", Database],
      ["Secrets Manager", KeyRound],
    ],
  ],
  [
    "Cloud-native infrastructure",
    [
      ["Linux", SiLinux],
      ["Docker", SiDocker],
      ["Kubernetes", SiKubernetes],
      ["Terraform", SiTerraform],
    ],
  ],
  [
    "CI/CD and GitOps",
    [
      ["Git", SiGit],
      ["GitHub Actions", SiGithubactions],
      ["Jenkins", SiJenkins],
      ["Argo CD", SiArgo],
    ],
  ],
  [
    "Monitoring and observability",
    [
      ["Prometheus", SiPrometheus],
      ["Grafana", SiGrafana],
    ],
  ],
  [
    "Programming & AI",
    [
      ["Java", FaJava],
      ["Python", SiPython],
      ["React", SiReact],
      ["FastAPI", SiFastapi],
    ],
  ],
  [
    "Testing",
    [
      ["pytest", SiPytest],
      ["Vitest", SiVitest],
    ],
  ],
];
