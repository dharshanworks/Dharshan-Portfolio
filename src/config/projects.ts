import { profile } from "./portfolio";
export type Project = {
  slug: string;
  name: string;
  title: string;
  repo: string;
  stage?: string;
  summary: string;
  question: string;
  problem: string;
  solution: string;
  flow: [string, string][];
  architecture: string[][];
  contribution?: string;
  decision: string;
  lesson: string;
  tech: string[];
};
export const projects: Project[] = [
  {
    slug: "agentshield",
    name: "AgentShield",
    title: "Deterministic Pre-Release Safety Gate for Banking AI Agents",
    repo: profile.github + "/AgentShield-Techthon-2026",
    stage: "https://d1mxngvau8pjb4.cloudfront.net/",
    summary:
      "A release gate that compares banking AI agents against signed evidence before a candidate can replace the active version.",
    question: "Did the payment actually go through?",
    problem:
      "An agent can sound certain about a transfer even when the banking tool timed out. A fluent answer can hide a regression, especially when a new model handles the same request differently.",
    solution:
      "AgentShield runs the active baseline and a candidate through the same banking scenarios. An independent evaluator checks their claims against sandbox receipts signed with HMAC-SHA256. Policy checks cover financial hallucinations, prompt injection, and disclosure of sensitive data or credentials.",
    flow: [
      [
        "Baseline + candidate",
        "Freeze both configurations and record their hashes so each result points back to the versions tested.",
      ],
      [
        "Evidence",
        "Compare the responses and execution records with receipts from the banking tools. Flag new failures separately from inconclusive runs.",
      ],
      [
        "Release gate",
        "BLOCK keeps the baseline in place. REVIEW calls for investigation. ALLOW makes the candidate eligible for authorized promotion.",
      ],
    ],
    architecture: [
      ["Browser", "CloudFront", "S3 · React"],
      ["CloudFront · API", "Application Load Balancer", "ECS Fargate"],
      ["ECR · image", "ECS Fargate", "RDS PostgreSQL"],
      ["Secrets Manager", "ECS Fargate", "Groq / Cerebras"],
      ["ECS Fargate", "CloudWatch Logs"],
    ],
    contribution:
      "My work covered frontend development, deployment of the AWS staging infrastructure, and automated CI validation. The staging environment in Mumbai uses simulated banking data. End-to-end promotion and rollback still need validation.",
    decision:
      "Keep model inference separate from the deterministic checks. Provider output can vary, but a given claim and receipt can be compared using the same rules. Terraform provisions the backend infrastructure, and GitHub Actions runs regression checks.",
    lesson:
      "A failed check and a missing result need different explanations. In a recorded staging run, a timeout-handling regression blocked release while a provider quota left a separate balance check inconclusive. Keeping both outcomes visible makes the decision easier to review.",
    tech: [
      "FastAPI",
      "React",
      "AWS ECS Fargate",
      "Python",
      "Groq",
      "Cerebras",
      "HMAC-SHA256",
      "S3",
      "CloudFront",
      "ECR",
      "RDS",
      "Secrets Manager",
      "Terraform",
      "GitHub Actions",
      "pytest",
      "Vitest",
    ],
  },
  {
    slug: "cloudcart",
    name: "CloudCart",
    title: "Cloud-Native E-Commerce Application",
    repo: profile.github + "/E-commerce-Cloud-Application",
    summary:
      "A containerized storefront with a GitOps delivery pipeline, from Jenkins builds to Kubernetes workloads on Amazon EKS.",
    question: "Which version is running in the cluster?",
    problem:
      "Building a storefront image is only one part of shipping it. The cluster needs a record of which version to run, and a developer needs a way to trace a slow request after deployment.",
    solution:
      "CloudCart pairs a React storefront and an Express API with MongoDB Atlas. Terraform defines the AWS infrastructure. Jenkins builds the Docker image, while Argo CD watches the deployment repository and reconciles the EKS cluster.",
    flow: [
      [
        "Build",
        "A GitHub webhook starts Jenkins. The pipeline runs SonarQube, OWASP Dependency Check and Trivy checks, builds the image and pushes it to ECR.",
      ],
      [
        "Reconcile",
        "Jenkins updates the GitOps repository. Argo CD applies the desired Kubernetes state to Amazon EKS. An Application Load Balancer exposes the application.",
      ],
      [
        "Observe",
        "Compare request rates and response times in Grafana with cluster metrics from Prometheus. Inspect individual log entries in Kibana.",
      ],
    ],
    architecture: [
      ["GitHub", "Jenkins", "Amazon ECR"],
      ["Jenkins", "GitOps repository", "Argo CD", "EKS"],
      ["Browser", "AWS ALB", "EKS workloads"],
      ["Prometheus", "Grafana"],
      ["Filebeat", "Elasticsearch", "Kibana"],
    ],
    decision:
      "Separate image creation from deployment. The registry stores the artifact, the GitOps repository records the desired version, and Argo CD applies it. Each step has something concrete to inspect.",
    lesson:
      "A successful build alone cannot tell you whether a rollout worked. Start with the requested version in Git, check what Kubernetes is running, then use metrics and logs to investigate how that version behaves.",
    tech: [
      "Amazon EKS",
      "Argo CD",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "Amazon ECR",
      "MongoDB Atlas",
      "React",
      "Express",
      "Node.js",
      "Prometheus",
      "Grafana",
      "Filebeat",
      "Elasticsearch",
      "Kibana",
    ],
  },
  {
    slug: "ai-knowledgeops",
    name: "AI KnowledgeOps",
    title: "AI KnowledgeOps Platform",
    repo: profile.github + "/AI-KnowledgeOps-Platform",
    summary:
      "A document question-answering platform that processes PDFs through Kafka and retrieves relevant passages with FAISS.",
    question: "How does a PDF become a useful answer?",
    problem:
      "A reader wants an answer from their own documents. Before the model can respond, the system has to extract the text, index it and find passages that relate to the question.",
    solution:
      "The React interface sends uploads and questions to FastAPI. A Kafka consumer handles document processing. At query time, the platform uses retrieval-augmented generation to give Groq context from the indexed documents.",
    flow: [
      [
        "Ingest",
        "An authenticated user uploads a PDF. FastAPI publishes a processing event to Kafka and a consumer extracts the document content.",
      ],
      [
        "Index",
        "The processing pipeline prepares embeddings for semantic search. FAISS indexes them so a question can be matched to relevant chunks.",
      ],
      [
        "Answer",
        "Retrieved passages supply context to the Groq model. Redis caches repeated responses.",
      ],
    ],
    architecture: [
      ["React", "FastAPI", "Kafka", "Consumer"],
      ["PDF processing", "FAISS", "Retrieved context", "Groq"],
      ["FastAPI", "PostgreSQL"],
      ["FastAPI", "Redis"],
      ["Docker build", "Amazon ECR", "Amazon EKS"],
    ],
    decision:
      "Separate PDF processing from the request path with a message queue. The deployment uses container images in ECR, Kubernetes workloads on EKS and an AWS load balancer for ingress. Prometheus and Grafana expose infrastructure metrics.",
    lesson:
      "Retrieval and generation give two distinct places to investigate an unhelpful answer. First check whether the document has been indexed and the right passage retrieved. Then look at how the model used that context.",
    tech: [
      "Kafka",
      "FAISS",
      "FastAPI",
      "Groq",
      "Redis",
      "PostgreSQL",
      "React",
      "Python",
      "Docker",
      "Kubernetes",
      "Amazon ECR",
      "Amazon EKS",
      "Prometheus",
      "Grafana",
    ],
  },
];
