import type { Metadata } from "next";
import { MedicalDisclaimer } from "@/components/vault/vault-bits";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description:
    "Important information about AI health summaries, clinical limitations, and emergency/SOS features.",
};

const disclaimers = [
  {
    title: "Informational Support Only — Not Medical Advice",
    body: "LifeLedger organizes your medical documents and provides plain-language educational summaries. Nothing on LifeLedger constitutes a medical diagnosis, clinical recommendation, prescription, or substitute for consulting a qualified, registered medical practitioner.",
  },
  {
    title: "AI Extraction & Summary Limitations",
    body: "Automated text extraction and Google Gemini AI analysis can misread low-resolution scans, handwritten notes, or non-standard report layouts, and laboratory reference ranges differ across labs. Always compare AI summaries against your original lab report and confirm with your doctor before starting, stopping, or changing any treatment.",
  },
  {
    title: "Emergency & SOS Feature Limitations",
    body: "Emergency helpline buttons (such as 112 National Emergency and 108 Ambulance) rely on your device's phone dialer. Triggering an SOS event inside LifeLedger records a personal safety audit log only and does not automatically dispatch live ambulance or emergency response services.",
  },
  {
    title: "Healthcare & Doctor Discovery",
    body: "Nearby hospitals and clinics are sourced from configured mapping providers (OpenStreetMap or Google Maps) and may not reflect real-time emergency capacity, operating hours, or service availability.",
  },
];

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Safety &amp; Clinical Notice
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Medical Disclaimer
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Understand the scope and boundaries of LifeLedger&apos;s AI insights, healthcare
          discovery, and emergency tools.
        </p>
      </header>

      <div className="mt-8">
        <MedicalDisclaimer />
      </div>

      <div className="mt-8 space-y-5">
        {disclaimers.map((item) => (
          <section key={item.title} className="surface-calm p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-foreground">{item.title}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

