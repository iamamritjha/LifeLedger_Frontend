import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the LifeLedger patient and doctor portals.",
};

const termsSections = [
  {
    title: "1. Platform Purpose & Non-Clinical Scope",
    body: "LifeLedger provides personal health record storage, timeline organization, optional AI-assisted report summaries, nearby healthcare discovery, and appointment scheduling tools. It is not a medical device, hospital, or clinical diagnosis service.",
  },
  {
    title: "2. Patient & Doctor Accounts",
    body: "You are responsible for maintaining the confidentiality of your sign-in credentials and providing accurate information. Doctor accounts require a Medical Council registration number during registration and are isolated to the doctor portal.",
  },
  {
    title: "3. Family Profiles & Consent",
    body: "When creating or managing a family member's profile, you confirm that you are authorized to store and manage that person's medical records and emergency information on their behalf.",
  },
  {
    title: "4. Medical Share Links & Emergency QR",
    body: "Medical Share links grant temporary or one-time access only to the specific reports you select, and may be revoked by you at any time. Emergency QR codes expose only the critical emergency fields you configure (such as blood group, allergies, medical conditions, critical notes, and emergency contacts) to anyone who scans the code until rotated or deactivated.",
  },
  {
    title: "5. Acceptable Use",
    body: "You agree not to upload unlawful content, attempt unauthorized access to other users' records, automate scraping against public share or discovery endpoints, or misuse AI analysis features.",
  },
  {
    title: "6. Medical & Emergency Limitations",
    body: "Always verify AI summaries and laboratory values with a registered medical practitioner. In a medical emergency, contact local emergency services (such as 112 or 108 in India) directly; LifeLedger's SOS action records a personal safety event and does not dispatch live emergency responders.",
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Legal</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Please read these terms carefully before using LifeLedger. See also our{" "}
          <Link href="/privacy" className="font-medium text-primary hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer" className="font-medium text-primary hover:underline">
            Medical Disclaimer
          </Link>
          .
        </p>
      </header>

      <div className="mt-10 space-y-5">
        {termsSections.map((section) => (
          <section key={section.title} className="surface-calm p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-foreground">{section.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}

        <section className="rounded-2xl border border-primary/20 bg-primary-soft/50 p-6 text-sm leading-relaxed text-muted-foreground">
          <h2 className="font-display text-base font-semibold text-foreground">
            Governing Law &amp; Legal Operator Pending Confirmation
          </h2>
          <p className="mt-2">
            The legal operator name, registered address, official support email, and governing
            jurisdiction details are pending confirmation from the project owner.
          </p>
        </section>
      </div>
    </div>
  );
}

