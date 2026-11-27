import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How LifeLedger collects, processes, stores, shares, and protects your account and health information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "Account details: first name, last name, email address, hashed password, and optional phone number, date of birth, gender, blood group, height, weight, address details, and profile photo.",
      "Doctor credentials (doctor portal): medical license number, specialization, experience, qualification, hospital/clinic affiliation, consultation fee, spoken languages, and slot availability.",
      "Managed family profiles: display name, relationship, optional date of birth, gender, blood group, phone number, allergies, medical conditions, emergency notes, and authorization confirmation.",
      "Health records & activity: uploaded medical report files (PDF, JPEG, PNG, WEBP), report metadata, extracted document text, AI-generated summaries, timeline milestones, appointments, prescriptions, emergency QR details, and SOS personal audit logs.",
    ],
  },
  {
    title: "2. How Your Information Is Used",
    body: [
      "To authenticate your account, maintain sessions, and isolate patient, doctor, and family-member records under your account.",
      "To store uploaded medical reports, generate your chronological health timeline, and produce optional plain-language AI summaries when you request report analysis.",
      "To power user-initiated Medical Share links (one-time or time-limited) and user-configured Emergency QR cards.",
      "To return nearby hospitals and clinics using the coordinates or search queries you provide.",
    ],
  },
  {
    title: "3. Third-Party Service Providers",
    body: [
      "Cloudinary: stores uploaded medical report files (using authenticated delivery type) and profile avatars. Authenticated downloads and shared-record downloads use time-limited signed URLs.",
      "Google Gemini API: when AI analysis is triggered, extracted clinical text or document content is sent to Google Gemini to produce structured summaries and explanations. AI outputs are informational only.",
      "Brevo: receives your email address and first name solely to deliver transactional verification OTPs, password reset codes, and email-change security notifications. Medical report contents are not included in authentication emails.",
      "OpenStreetMap / Google Maps: receives location coordinates or search parameters when you use nearby healthcare discovery.",
    ],
  },
  {
    title: "4. Cookies & Browser Storage",
    id: "cookies",
    body: [
      "refreshToken (HttpOnly cookie): set by the backend for up to 7 days to keep you signed in and rotate refresh sessions securely.",
      "sidebar_state (cookie): stores your dashboard sidebar expand/collapse preference for 7 days.",
      "lifeledger_theme (localStorage): remembers your light, dark, or system theme preference.",
      "lifeledger_share_sess_<token> (sessionStorage): temporarily holds a 15-minute recipient viewing session token while viewing a shared medical record link.",
      "LifeLedger does not use third-party advertising cookies or behavioral analytics trackers.",
    ],
  },
  {
    title: "5. Deletion & Retention",
    body: [
      "Deleting an individual report removes the stored file from Cloudinary and marks the report and its associated timeline events as deleted in the database.",
      "Account deletion disables your account and revokes active refresh sessions. Complete cascading deletion across all historical records and fixed retention schedules are subject to final policy confirmation by the project owner.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Legal</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          This policy describes how LifeLedger handles account, family, and medical record data
          based on the current platform implementation.
        </p>
      </header>

      <div className="mt-10 space-y-6">
        {sections.map((section) => (
          <section key={section.title} id={section.id} className="surface-calm p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-foreground">{section.title}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {section.body.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="rounded-2xl border border-primary/20 bg-primary-soft/50 p-6 text-sm leading-relaxed text-muted-foreground">
          <h2 className="font-display text-base font-semibold text-foreground">
            Operator &amp; Hosting Details Pending Owner Confirmation
          </h2>
          <p className="mt-2">
            The legal entity name, registered physical address, official privacy contact email,
            cloud data-residency regions, and formal retention timeframes are pending confirmation by
            the LifeLedger project owner before commercial publication. For related details, review{" "}
            <Link href="/security" className="font-medium text-primary hover:underline">
              Security
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="font-medium text-primary hover:underline">
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

