const email = "alxphelps11@gmail.com";

/** Site-wide copy and links — edit here to update the whole portfolio */
export const site = {
  name: "Alex Phelps",
  shortName: "Alex Phelps",
  businessName: "Phelps LLC",
  title: "Senior DevOps Engineer",
  tagline: "AWS, Kubernetes & AI agents",
  location: "Wilmington, North Carolina",
  email,
  emailHref: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/alxphelps/",
  github: "https://github.com/alxphelps",
  /** Large headshot in the hero */
  profileImagePath: "/headshot.png",
  /** Small headshot in the site header (top left) */
  headerImagePath: "/small.png",
  employment: [
    {
      company: "American Express / Kabbage",
      role: "Senior DevOps Engineer",
      dates: "May 2018 – Present",
      highlights: [
        "Led the migration of Kabbage’s infrastructure to AWS and built highly available EKS clusters for production services.",
        "Started an AI agent project to identify inefficient resource allocations by analyzing EKS usage and validating Kubernetes quotas.",
        "Use GitHub Copilot and OpenAI Codex to automate infrastructure tasks, write code, and troubleshoot production issues.",
        "Automated AMI builds and security patching with Terraform and Packer. Standardized CI/CD pipelines with Bamboo and GitHub Actions.",
        "Designed and operated highly available Vault and Consul clusters for secrets management and service discovery.",
      ],
    },
    {
      company: "AT&T",
      role: "Specialist Applications Developer",
      dates: "Aug 2014 – May 2018",
      highlights: [
        "Led the automation of Kubernetes cluster deployments.",
        "Set up monitoring with Prometheus and Grafana.",
        "Developed REST APIs and modernized Java applications.",
      ],
    },
  ],
} as const;
