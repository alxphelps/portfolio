import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { site } from "@/lib/site";

export function Experience() {
  return (
    <section id="work" className="section-pad scroll-mt-24 border-t border-white/5">
      <div className="page-shell">
        <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight tracking-tight">
          Experience
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr] xl:gap-10">
          {site.employment.map((job) => (
            <Card
              key={job.company}
              className="border-white/10 bg-gradient-to-b from-card/90 to-card/30 xl:p-3"
            >
              <CardHeader className="space-y-2">
                <p className="text-sm font-medium text-violet-300 xl:text-base">{job.company}</p>
                <CardTitle className="text-xl leading-snug xl:text-2xl">{job.role}</CardTitle>
                <p className="text-sm text-muted-foreground">{job.dates}</p>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-3 pl-5 text-pretty text-base leading-relaxed text-muted-foreground marker:text-violet-400 xl:text-lg xl:leading-relaxed">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="pl-1">{highlight}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
