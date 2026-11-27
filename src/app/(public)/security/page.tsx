import type { Metadata } from "next";
import { FileLock2, KeyRound, QrCode, ShieldCheck, Timer } from "lucide-react";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Factual overview of authentication, access control, file storage, and sharing safeguards in LifeLedger.",
};

const controls = [
  {
    icon: KeyRound,
    title: "Authentication & Session Protection",
    body: "Passwords are hashed with bcrypt. Short-lived JWT access tokens stay in browser memory, while refresh tokens are stored in HttpOnly cookies and persisted in MongoDB as SHA-256 hashes with token rotation and reuse detection. OTP verification codes are hashed with SHA-256, capped at 5 attempts, and expire automatically.",
  },
  {
    icon: FileLock2,
    title: "Authenticated Storage & Signed Downloads",
    body: "Medical report files (PDF and images) are uploaded to Cloudinary using authenticated delivery under account-scoped folders. Downloading a report or viewing a shared package uses time-limited signed URLs valid for 1 hour.",
  },
  {
    icon: ShieldCheck,
    title: "Portal Isolation & Ownership Checks",
    body: "Patient and doctor accounts are separated by role checks at sign-in, in route middleware, and across backend endpoints. Family member profiles, timelines, and reports are scoped to the owning user account.",
  },
  {
    icon: QrCode,
    title: "Scoped Sharing & Emergency Separation",
    body: "Medical Share links use 256-bit random tokens (stored as SHA-256 hashes), support one-time or time-limited (15–60 minute) access to explicitly selected reports, and can be revoked anytime. Emergency QR shares only critical emergency fields via a separate rotatable token.",
  },
  {
    icon: Timer,
    title: "API & Upload Hardening",
    body: "The backend applies Helmet security headers, strict origin CORS, 100 KB JSON body limits, file type/size validation (10 MB for reports, 5 MB for avatars), and rate limiting across global, auth, upload, AI, and public share routes. The frontend sets Content-Security-Policy and X-Frame-Options headers.",
  },
];

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Security</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          How LifeLedger Protects Your Vault
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          A transparent summary of the security controls implemented in the LifeLedger frontend
          and backend.
        </p>
      </header>

      <div className="mt-10 grid gap-5">
        {controls.map((item) => (
          <section key={item.title} className="surface-calm flex gap-4 p-6 sm:p-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
              <item.icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          </section>
        ))}

        <section className="rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground sm:p-8">
          <h2 className="font-display text-base font-semibold text-foreground">
            Important Architecture Clarifications
          </h2>
          <ul className="mt-3 space-y-2.5">
            <li>
              • LifeLedger uses server-side document text extraction and Google Gemini AI analysis,
              which means the backend processes readable report content rather than operating as a
              zero-knowledge end-to-end encrypted vault.
            </li>
            <li>
              • Infrastructure-level encryption at rest and geographic data residency depend on the
              configured MongoDB, Cloudinary, and hosting provider regions chosen by the platform
              owner.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

