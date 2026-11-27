import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Github,
  HeartPulse,
  Layers,
  Layout,
  Linkedin,
  Server,
  Sparkles,
} from "lucide-react";

import { Reveal, SectionHeading } from "@/components/landing/reveal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the team building LifeLedger through backend engineering, frontend development, and a shared vision for accessible healthcare information.",
};

const teamMembers = [
  {
    name: "Amrit Prakash",
    initials: "AP",
    role: "Backend Developer & Core Product Engineering",
    focusLabel: "Server, Data & Intelligence",
    intro:
      "Architects and maintains LifeLedger's backend foundation, focusing on reliable APIs, structured medical data modeling, authentication security, and AI-powered document analysis.",
    responsibilities: [
      "Backend architecture and API development",
      "Database design and management",
      "Authentication and authorization",
      "AI integration and backend intelligence",
      "Core application logic and system integration",
    ],
    github: "https://github.com/iamamritjha",
    linkedin: "https://www.linkedin.com/in/amrit-prakash-33b557257/",
    accentTone: "primary" as const,
  },
  {
    name: "Tanushri Sahu",
    initials: "TS",
    role: "Frontend Developer & UI Engineering",
    focusLabel: "Interface & User Experience",
    intro:
      "Shapes LifeLedger's user-facing application, translating complex health records, timelines, and workflows into calm, accessible, and responsive interfaces across every screen size.",
    responsibilities: [
      "Frontend application development",
      "User interface and component development",
      "Responsive design and layouts",
      "User experience and frontend integration",
    ],
    github: "https://github.com/Tanushri2706",
    linkedin: "https://www.linkedin.com/in/tanushree-sahu-876542376/",
    accentTone: "accent" as const,
  },
];

const collaborationPillars = [
  {
    icon: Server,
    title: "Backend Engineering",
    description:
      "APIs, structured data management, authentication flows, AI integrations, and core application logic that keep records organized and protected.",
  },
  {
    icon: Layout,
    title: "Frontend Engineering",
    description:
      "User-facing experiences, reusable components, responsive layouts, and clear interactions designed for patients, families, and doctors.",
  },
  {
    icon: Layers,
    title: "Seamless Collaboration",
    description:
      "Connecting backend intelligence and frontend clarity into one integrated healthcare platform where complex records feel simple to navigate.",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* A. Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase shadow-[var(--shadow-xs)]">
              <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
              THE PEOPLE BEHIND LIFELEDGER
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">
              Meet the Team Building <span className="text-gradient-brand">LifeLedger</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              LifeLedger is built through close collaboration between backend engineering, frontend
              development, and a shared vision to make personal healthcare technology calmer,
              clearer, and more reliable.
            </p>
          </Reveal>
        </div>
      </section>

      {/* B. Detailed Team Member Profiles */}
      <section className="mx-auto max-w-6xl px-5 pb-20 lg:pb-24">
        <div className="space-y-8">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08}>
              <article className="surface-calm overflow-hidden p-6 sm:p-8 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-[0.95fr_1.35fr] lg:items-start">
                  {/* Identity, role & social links column */}
                  <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                    <div>
                      <div className="flex items-center gap-4">
                        <Avatar className="size-16 shrink-0 border border-border shadow-[var(--shadow-xs)]">
                          <AvatarFallback
                            className={
                              member.accentTone === "primary"
                                ? "bg-primary-soft font-display text-lg font-semibold text-primary"
                                : "bg-accent-soft font-display text-lg font-semibold text-accent-foreground"
                            }
                          >
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <Badge variant="secondary" className="mb-1.5 text-[11px] font-medium">
                            {member.focusLabel}
                          </Badge>
                          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                            {member.name}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-4 text-sm font-semibold text-primary">{member.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {member.intro}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Button asChild variant="outline" size="sm" className="gap-2">
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on GitHub`}
                        >
                          <Github className="size-4" aria-hidden="true" />
                          GitHub
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm" className="gap-2">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                        >
                          <Linkedin className="size-4" aria-hidden="true" />
                          LinkedIn
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Responsibilities & contributions column */}
                  <div>
                    <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                      Key Contributions &amp; Responsibilities
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {member.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl bg-surface p-3.5 text-sm text-foreground"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* C. How We Work Together */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Engineering Collaboration"
            title="How We Work Together"
            subtitle="Every part of LifeLedger connects solid server engineering with an approachable user interface."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {collaborationPillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.07}>
                <div className="surface-calm h-full p-7">
                  <span className="grid size-12 place-items-center rounded-lg bg-primary-soft text-primary">
                    <pillar.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* D. Our Shared Vision */}
      <section className="mx-auto max-w-4xl px-5 py-20 lg:py-24">
        <Reveal variant="scale">
          <div className="glass-ai p-8 text-center sm:p-12">
            <span className="mx-auto grid size-12 place-items-center rounded-xl bg-card text-primary shadow-[var(--shadow-xs)]">
              <HeartPulse className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Our Shared Vision
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Making personal healthcare information organized, accessible, and genuinely useful
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Medical reports, prescriptions, and family health history should never feel scattered
              or hard to understand. Our goal is to bring clarity and structure to everyday health
              information so individuals and families can navigate care with greater confidence.
            </p>
          </div>
        </Reveal>
      </section>

      {/* E. Call to Action */}
      <section className="mx-auto max-w-6xl px-5 pb-20 lg:pb-24">
        <Reveal variant="scale">
          <div
            className="rounded-3xl px-6 py-12 text-center shadow-[var(--shadow-glow)] sm:px-14 sm:py-14"
            style={{ backgroundImage: "var(--gradient-brand)" }}
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight text-primary-foreground sm:text-3xl">
              Explore what we&apos;re building at LifeLedger
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              See how LifeLedger brings together medical report storage, plain-language AI
              summaries, health timelines, and nearby healthcare discovery.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="min-h-12 px-6 text-base">
                <Link href="/">
                  Explore LifeLedger
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-12 border-primary-foreground/30 bg-transparent px-6 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="/#features">View Platform Features</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

