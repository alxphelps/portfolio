const capabilities = [
  "Design, deploy, and maintain highly available AWS infrastructure and production Kubernetes environments.",
  "Build AI agents that help teams find unused capacity in their EKS clusters.",
  "Automate infrastructure provisioning, security patches, and releases.",
  "Manage secrets and service discovery with HashiCorp Vault and Consul.",
  "Track down production issues across services using logs, metrics, and traces.",
];

export function About() {
  return (
    <section className="section-pad border-t border-white/5">
      <div id="what-i-do" className="page-shell scroll-mt-24">
        <div className="grid gap-fluid-lg text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-muted-foreground lg:grid-cols-2 lg:gap-fluid-xl">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground xl:text-3xl">What I can do</h2>
            <ul className="mt-6 space-y-4">
              {capabilities.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-orange-400" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-[70ch] space-y-5 text-pretty">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground xl:text-3xl">Recent focus</h2>
            <p>
              Developing AI-powered agents to analyze Kubernetes resource utilization, validate
              resource quotas, and identify opportunities for infrastructure optimization.
            </p>
            <p>
              Integrating AI-assisted engineering into daily development and operational workflows
              using GitHub Copilot and OpenAI Codex to accelerate infrastructure automation,
              code development, and troubleshooting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
