import { Activity, Bot, Cloud, Workflow } from "lucide-react";

export const expertiseIntro = {
  title: "Senior DevOps Engineer specializing in cloud infrastructure, platform engineering, and intelligent automation.",
  summary:
    "Extensive experience with AWS infrastructure, Kubernetes platforms, CI/CD, and Infrastructure as Code, with a growing focus on AI-assisted engineering and intelligent automation to improve reliability, operational efficiency, and developer productivity.",
} as const;

export const expertisePillars = [
  {
    icon: Cloud,
    title: "AWS & Kubernetes",
    bullets: [
      "Highly available EKS clusters and upgrades",
      "VPC networking, IAM policies, and Auto Scaling",
      "Linux and Windows workloads on EC2",
    ],
  },
  {
    icon: Bot,
    title: "AI & agent development",
    bullets: [
      "AI agents for Kubernetes resource analysis",
      "Prompt engineering for operational troubleshooting",
      "AI-assisted coding with GitHub Copilot and OpenAI Codex",
    ],
  },
  {
    icon: Workflow,
    title: "Infrastructure as code & CI/CD",
    bullets: [
      "AWS provisioning with Terraform",
      "Automated AMI builds and patching with Packer",
      "Release pipelines in GitHub Actions and Bamboo",
    ],
  },
  {
    icon: Activity,
    title: "Security & observability",
    bullets: [
      "Secrets management with Vault and AWS Secrets Manager",
      "Service discovery with Consul",
      "Metrics, logs, and traces with Datadog, Splunk, and OpenTelemetry",
    ],
  },
] as const;

/** Combined tools & platforms (deduplicated) */
export const toolsAndPlatforms = [
  "Amazon EKS",
  "EC2",
  "S3",
  "RDS",
  "VPC",
  "IAM",
  "Auto Scaling",
  "AMIs",
  "AWS Secrets Manager",
  "Kubernetes",
  "Docker",
  "GitHub Copilot",
  "OpenAI Codex",
  "Terraform",
  "Packer",
  "Vault",
  "Consul",
  "GitHub Actions",
  "Bamboo",
  "Artifactory",
  "Chef",
  "Linux",
  "Windows",
  "Datadog",
  "Prometheus",
  "Grafana",
  "Splunk",
  "OpenTelemetry",
  "Python",
  "Bash",
  "PowerShell",
  "Java",
] as const;
