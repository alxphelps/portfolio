"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { site } from "@/lib/site";
import { expertiseIntro, expertisePillars } from "@/lib/expertise-content";

const socialLinks = [
  { href: site.github, label: "GitHub", icon: Github },
  { href: site.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: site.emailHref, label: "Email", icon: Mail },
] as const;

export function Hero() {
  const [showPhoto, setShowPhoto] = useState(true);
  const onImageError = useCallback(() => setShowPhoto(false), []);

  return (
    <section id="expertise" className="section-pad scroll-mt-24">
      <div className="page-shell grid items-start gap-10 lg:grid-cols-[clamp(14rem,18vw,19rem)_minmax(0,1fr)] lg:gap-[clamp(3rem,5vw,6rem)]">
        {/* Left: photo, name, location, social */}
        <aside className="grid grid-cols-[min(32%,10rem)_1fr] items-center gap-4 sm:grid-cols-[min(25%,12rem)_1fr_auto] sm:gap-6 lg:flex lg:flex-col lg:items-stretch lg:gap-8">
          <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-2 shadow-xl shadow-black/30 sm:p-3">
            {showPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.profileImagePath}
                alt={site.name}
                width={265}
                height={228}
                className="mx-auto block h-auto w-full object-contain"
                onError={onImageError}
              />
            ) : (
              <div className="flex aspect-[265/228] items-center justify-center rounded-xl bg-gradient-to-br from-violet-950/80 to-zinc-950">
                <span className="text-3xl font-bold text-gradient-brand sm:text-5xl">AP</span>
              </div>
            )}
          </div>

          <div className="profile-glass-card">
            <div className="profile-glass-card__inner p-3 sm:p-4 xl:p-5">
              <h1 className="text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl xl:text-2xl">
                {site.name}
              </h1>
              <p className="mt-1 text-xs text-violet-200 sm:text-sm xl:text-base">{site.title}</p>
              <ul className="mt-4 hidden space-y-3 sm:block">
                {site.employment.map((job) => (
                  <li key={job.company}>
                    <p className="text-sm font-medium text-white/90 xl:text-base">{job.company}</p>
                    <p className="text-[0.8125rem] text-white/70 xl:text-sm">{job.dates}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-white/75 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {site.location}
              </p>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-3 gap-4 sm:col-span-1 sm:grid-cols-1 lg:grid-cols-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground shadow-lg shadow-black/20 transition-all hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-foreground sm:w-14 lg:aspect-square lg:h-auto lg:w-full"
                aria-label={label}
              >
                <Icon className="size-6 lg:size-[clamp(1.625rem,2vw,2rem)]" />
              </Link>
            ))}
          </div>
        </aside>

        {/* Right: Expertise */}
        <div className="min-w-0">
          <p className="text-sm font-medium uppercase tracking-widest text-violet-400 xl:text-base">Expertise</p>
          <div className="mt-4 max-w-[76ch] text-[clamp(1.0625rem,1.35vw,1.375rem)]">
            <h2 className="text-[clamp(1.5rem,2.05vw,2.125rem)] font-semibold leading-[1.12] tracking-tight">
              {expertiseIntro.title}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              {expertiseIntro.summary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Badge variant="secondary" className="border-white/10 bg-white/[0.06] px-3 py-1 text-sm">
              12+ years in engineering
            </Badge>
            <Badge variant="secondary" className="border-white/10 bg-white/[0.06] px-3 py-1 text-sm">
              8+ years with AWS &amp; Kubernetes
            </Badge>
            <Badge variant="outline" className="border-white/15 px-3 py-1 text-sm">
              US time zones
            </Badge>
          </div>

          <div className="mt-10 grid gap-x-[clamp(1.5rem,3vw,4rem)] gap-y-8 sm:grid-cols-2">
            {expertisePillars.map(({ title, icon: Icon, bullets }) => (
              <div key={title} className="border-t border-white/10 pt-5">
                <h3 className="flex items-center gap-3 text-[clamp(1rem,1.35vw,1.375rem)] font-semibold tracking-tight">
                  <Icon className="h-5 w-5 shrink-0 text-violet-400 xl:h-6 xl:w-6" aria-hidden />
                  {title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-pretty text-[clamp(0.9375rem,1.1vw,1.125rem)] leading-relaxed text-muted-foreground">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
