import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiLinux,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGit,
  SiGithubactions,
  SiJenkins,
  SiArgo,
  SiPrometheus,
  SiGrafana,
  SiPython,
  SiPytest,
  SiVitest,
} from "react-icons/si";
import {
  Database,
  HardDrive,
  Globe,
  Container,
  Boxes,
  Server,
  KeyRound,
} from "lucide-react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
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
    "Programming",
    [
      ["Java", FaJava],
      ["Python", SiPython],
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
