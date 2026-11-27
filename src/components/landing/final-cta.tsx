"use client";

import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

import { Reveal } from "./reveal";

const platformLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "AI Health Vault", href: "/#ai-preview" },
  { label: "Find Healthcare", href: "/hospitals" },
];

const resourceLinks = [
  { label: "FAQs", href: "/#faq" },
  { label: "Security", href: "/security" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Medical Disclaimer", href: "/disclaimer" },
  { label: "Contact Support", href: "/support" },
];

export function FinalCta() {
  const { user, isAuthenticated } = useAuth();
  const dashboardUrl = user?.role === "doctor" ? "/doctor" : "/dashboard";

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 lg:py-24">
      <Reveal variant="scale">
        <div
          className="rounded-3xl px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-14"
          style={{ backgroundImage: "var(--gradient-brand)" }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
            Take control of your health journey.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            Add your first report in under two minutes. No card, no clinic visit, no paperwork.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-9 min-h-12 px-6 text-base">
            <Link href={isAuthenticated ? dashboardUrl : "/signup"}>
              {isAuthenticated ? "Go to Your Dashboard" : "Start Your Health Vault"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { user, isAuthenticated } = useAuth();

  const accountLinks = !isAuthenticated
    ? [
        { label: "Sign In", href: "/signin" },
        { label: "Create Account", href: "/signup" },
      ]
    : user?.role === "doctor"
      ? [
          { label: "Doctor Console", href: "/doctor" },
          { label: "Settings", href: "/doctor/settings" },
        ]
      : [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Settings", href: "/settings" },
        ];

  return (
    <footer className="border-t border-border bg-card/40 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                <HeartPulse className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-foreground">
                LifeLedger
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-foreground">
              Connecting You to Better Healthcare
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Informational support only — always consult a registered medical practitioner before
              making clinical decisions.
            </p>
          </div>

          <nav aria-label="Platform">
            <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources and Legal">
            <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              Resources &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              Account
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} LifeLedger · Connecting You to Better Healthcare</p>
          <p>Informational support only — always consult a registered medical practitioner.</p>
        </div>
      </div>
    </footer>
  );
}
