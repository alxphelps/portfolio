import type { ComponentType, ReactNode } from "react";
import {
  ArrowRight,
  Box,
  Cloud,
  Container,
  ExternalLink,
  Github,
  Globe,
  Lock,
  Server,
  Workflow,
} from "lucide-react";
import { deployArchitecture, deployFlowSteps, diagramSources, terraformResources } from "@/lib/deploy-architecture";

function FlowNode({
  href,
  icon: Icon,
  label,
  accent = "violet",
}: {
  href: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  accent?: "violet" | "orange" | "fuchsia";
}) {
  const ring =
    accent === "orange"
      ? "from-orange-500/30 to-violet-500/10"
      : accent === "fuchsia"
        ? "from-fuchsia-500/30 to-violet-500/10"
        : "from-violet-500/35 to-fuchsia-500/10";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} source on GitHub (opens in a new tab)`}
      className={`group relative flex w-full min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-b ${ring} p-3 shadow-lg shadow-black/25 transition-colors hover:border-violet-400/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 md:flex-1 md:flex-col md:px-2 md:py-5 md:text-center xl:py-6`}
    >
      <ExternalLink className="absolute right-2 top-2 size-3.5 text-muted-foreground group-hover:text-foreground" aria-hidden />
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-background/80 xl:h-12 xl:w-12">
        <Icon className="h-5 w-5 text-violet-300" aria-hidden />
      </div>
      <p className="text-sm font-semibold text-foreground md:text-xs lg:text-sm xl:text-base">{label}</p>
    </a>
  );
}

function FlowArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center text-violet-400/70" aria-hidden>
      <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0 xl:h-5 xl:w-5" />
    </div>
  );
}

function DiagramRow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
      <div className="flex flex-col gap-1.5 md:flex-row lg:gap-3 xl:gap-5">
        {children}
      </div>
    </div>
  );
}

function FileLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs text-violet-300 underline-offset-4 hover:text-violet-200 hover:underline"
    >
      {label}
      <ExternalLink className="h-3 w-3" aria-hidden />
    </a>
  );
}

export function DeploymentArchitecture() {
  return (
    <section id="architecture" className="section-pad scroll-mt-24 border-t border-white/5">
      <div className="page-shell">
        <p className="text-sm font-medium uppercase tracking-widest text-violet-400">Platform</p>
        <h2 className="mt-3 max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight tracking-tight">
          How this site is deployed on AWS
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={deployArchitecture.portfolioRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground hover:border-violet-500/30"
          >
            <Github className="h-3.5 w-3.5" aria-hidden />
            portfolio repo
          </a>
          <a
            href={deployArchitecture.terraformRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground hover:border-violet-500/30"
          >
            <Github className="h-3.5 w-3.5" aria-hidden />
            terraform-infra repo
          </a>
        </div>

        <div className="mt-10 space-y-5">
          <DiagramRow title="CI/CD pipeline">
            <FlowNode icon={Github} label="GitHub" href={diagramSources.github} />
            <FlowArrow />
            <FlowNode icon={Workflow} label="GitHub Actions" href={diagramSources.actions} accent="fuchsia" />
            <FlowArrow />
            <FlowNode icon={Box} label="Amazon ECR" href={diagramSources.ecr} accent="orange" />
            <FlowArrow />
            <FlowNode icon={Server} label="SSM Run Command" href={diagramSources.ssm} />
            <FlowArrow />
            <FlowNode icon={Container} label="Docker Compose" href={diagramSources.compose} />
          </DiagramRow>

          <DiagramRow title="Infrastructure">
            <FlowNode icon={Globe} label="Route 53" href={diagramSources.route53} />
            <FlowArrow />
            <FlowNode icon={Lock} label="ALB + ACM" href={diagramSources.alb} accent="fuchsia" />
            <FlowArrow />
            <FlowNode icon={Server} label="EC2 (ASG)" href={diagramSources.asg} />
            <FlowArrow />
            <FlowNode icon={Cloud} label="nginx → app" href={diagramSources.nginx} accent="orange" />
          </DiagramRow>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-base font-semibold text-foreground">Deploy steps</h3>
            <ol className="mt-4 space-y-4">
              {deployFlowSteps.map((s) => (
                <li key={s.step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-xs font-semibold text-violet-300">
                    {s.step}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                    <div className="mt-1.5">
                      <FileLink href={s.fileUrl} label={s.fileLabel} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="text-base font-semibold text-foreground">
              Provisioned in {" "}
              <a
                href={deployArchitecture.terraformRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:text-violet-200 underline underline-offset-4"
              >
                terraform-infra
              </a>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {terraformResources.map((resource) => (
                <li key={resource.label} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/90" />
                  <div>
                    <p>{resource.label}</p>
                    <FileLink href={resource.fileUrl} label={resource.fileLabel} />
                  </div>
                </li>
              ))}
            </ul>
            
          </div>
        </div>
      </div>
    </section>
  );
}
