type Profile = {
  name: string;
  role: string;
  positioning: string[];
  headline: string;
  description: string;
  location: string;
  degree: string;
  school: string;
  batch: number;
  cgpaNote: string;
  github: string;
  linkedin: string;
  leetcode: string;
  email?: string;
  pdf?: string;
  bio: string;
};

export const profile: Profile = {
  name: "Dharshan R",
  role: "Aspiring Software Engineer · AI Application Developer · Cloud & DevOps Enthusiast",
  positioning: [
    "Aspiring Software Engineer",
    "AI Application Developer",
    "Cloud and DevOps Enthusiast",
  ],
  headline: "Engineering intelligent, scalable Cloud systems.",
  description:
    "An Information Technology student passionate about software engineering, artificial intelligence, cloud infrastructure, automation, and building meaningful digital experiences.",
  location: "Udumalpet, Tamil Nadu, India",
  degree: "B.Tech Information Technology",
  school: "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
  batch: 2027,
  cgpaNote:
    "Final-year undergraduate transcript / CGPA details will be added once an approved résumé PDF is supplied.",
  github: "https://github.com/dharshanworks",
  linkedin: "https://www.linkedin.com/in/iamdharshanrt/",
  leetcode: "https://leetcode.com/u/iamdharsharnt/",
  bio: "I’m a final-year Information Technology student building across software engineering, AI applications, and cloud infrastructure—focused on how intelligent systems are designed, tested, deployed, and observed reliably.",
};

export type DomainPillar = {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
};

export const domains: DomainPillar[] = [
  {
    slug: "artificial-intelligence",
    href: "/artificial-intelligence",
    eyebrow: "01 · AI Engineering",
    title: "Artificial Intelligence & AI Security",
    summary:
      "Designing deterministic evaluation gates, retrieval-augmented generation pipelines, and multi-agent conversational workflows with verifiable outputs.",
    highlights: [
      "Baseline vs. candidate evaluation & HMAC-SHA256 receipts",
      "FAISS semantic indexing & Groq / Cerebras LLM integration",
      "Real-time voice AI orchestration with Whisper & Ollama",
    ],
  },
  {
    slug: "software-engineering",
    href: "/software-engineering",
    eyebrow: "02 · Full-Stack & Core CS",
    title: "Software Engineering & Web Systems",
    summary:
      "Building clean modular applications in Java, Python, React, Next.js, and FastAPI—backed by structured persistence, automated tests, and responsive UI.",
    highlights: [
      "Layered OOP, MVC/DAO design & RBAC in Java + MySQL",
      "Interactive React, Vite & Next.js interfaces with Playwright/Vitest",
      "FastAPI & Express services with WebSocket and REST contracts",
    ],
  },
  {
    slug: "cloud-devops",
    href: "/cloud-devops",
    eyebrow: "03 · Infrastructure & Reliability",
    title: "Cloud Computing & DevOps Automation",
    summary:
      "Containerizing workloads, automating delivery with GitHub Actions and Jenkins, reconciling Amazon EKS via Argo CD, and diagnosing production-style failures.",
    highlights: [
      "AWS ECS Fargate, EKS, ECR, S3, CloudFront, RDS & Terraform",
      "GitOps delivery with Argo CD, Helm charts & DevSecOps scans",
      "Observability & RCA with Prometheus, Grafana, Loki & ELK",
    ],
  },
];

export const achievements: {
  title: string;
  result: string;
  year: string;
  context: string;
  description: string;
  link?: string;
}[] = [
  {
    title: "Visionet Talent Quest 2026",
    result: "Grand finale finalist",
    year: "2026",
    context: "Top 30 teams · Techthon Grand Finale",
    description:
      "Selected among the top 30 teams for the Techthon Grand Finale with AgentShield, an evidence-based safety gate for banking AI agents.",
    link: "https://github.com/dharshanworks/AgentShield-Techthon-2026",
  },
  {
    title: "Pixel to Page",
    result: "Second place",
    year: "Challenge",
    context: "24-hour responsive web design & build",
    description:
      "Built a responsive Samsung Fold and Flip landing page in a 24-hour challenge, placing second overall.",
    link: "https://samsungfolds.netlify.app/",
  },
  {
    title: "National Hackathon",
    result: "Fifth place",
    year: "National",
    context: "Top 5 among 300+ participating teams",
    description:
      "Developed a responsive weather application in a field of over 300 teams.",
    link: "https://weatherproapp2.netlify.app/",
  },
];

export const sections = [
  "About",
  "Projects",
  "Skills",
  "Achievements",
  "Contact",
];

export const expertiseLinks = [
  { label: "Dashboard Overview", href: "/overview", note: "Unified profile" },
  { label: "Technical Skills", href: "/skills", note: "Searchable matrix" },
  {
    label: "Artificial Intelligence",
    href: "/artificial-intelligence",
    note: "AI apps & safety",
  },
  {
    label: "Software Engineering",
    href: "/software-engineering",
    note: "Full-stack & Java/Python",
  },
  {
    label: "Cloud and DevOps",
    href: "/cloud-devops",
    note: "AWS, EKS & GitOps",
  },
  {
    label: "Technical Labs",
    href: "/labs",
    note: "GitHub labs & RCA",
  },
  { label: "Education", href: "/education", note: "B.Tech IT · 2027" },
];

export const dashboardSidebar = [
  { label: "Overview", href: "/overview" },
  { label: "About Me", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Technical Skills", href: "/skills" },
  { label: "Artificial Intelligence", href: "/artificial-intelligence" },
  { label: "Software Engineering", href: "/software-engineering" },
  { label: "Cloud and DevOps", href: "/cloud-devops" },
  { label: "Education", href: "/education" },
  { label: "Achievements", href: "/achievements" },
  { label: "Technical Labs", href: "/labs" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];
