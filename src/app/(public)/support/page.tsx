"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LifeBuoy, Send } from "lucide-react";

import { Field, FormAlert } from "@/components/auth/form-bits";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";

// Backend POST /api/v1/support/contact is paused until official SUPPORT_EMAIL is configured.
const SUPPORT_SUBMISSION_ENABLED = false;

export default function SupportPage() {
  const { user } = useAuth();

  const [category, setCategory] = useState("general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  useEffect(() => {
    if (user) {
      const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
      if (fullName && !name) setName(fullName);
      if (user.email && !email) setEmail(user.email);
    }
  }, [user, name, email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Support</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Contact Support &amp; Report an Issue
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Need help with your vault, sharing links, or want to report a technical problem?
        </p>
      </header>

      <div className="mt-8 space-y-6">
        {!SUPPORT_SUBMISSION_ENABLED ? (
          <FormAlert
            tone="error"
            title="Automated support email delivery is not configured yet"
          >
            The official support recipient address (<code>SUPPORT_EMAIL</code>) has not been
            configured by the platform owner yet. Form submission is disabled so your message is not
            silently dropped.
          </FormAlert>
        ) : null}

        <form onSubmit={handleSubmit} className="surface-calm space-y-5 p-6 sm:p-8">
          <div className="space-y-2">
            <Label htmlFor="support-category" className="text-sm font-medium">
              Topic
            </Label>
            <Select value={category} onValueChange={setCategory} disabled={!SUPPORT_SUBMISSION_ENABLED}>
              <SelectTrigger id="support-category" className="h-12 rounded-[var(--radius-md)]">
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General Support</SelectItem>
                <SelectItem value="issue">Report an Issue / Bug</SelectItem>
                <SelectItem value="privacy">Privacy &amp; Account Question</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="support-name"
              label="Your name"
              placeholder="Ananya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!SUPPORT_SUBMISSION_ENABLED}
              required
            />
            <Field
              id="support-email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!SUPPORT_SUBMISSION_ENABLED}
              required
            />
          </div>

          <Field
            id="support-subject"
            label="Subject"
            placeholder="Brief summary of your question or issue"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={!SUPPORT_SUBMISSION_ENABLED}
            required
          />

          <div className="space-y-2">
            <Label htmlFor="support-message" className="text-sm font-medium">
              Message
            </Label>
            <Textarea
              id="support-message"
              rows={5}
              placeholder="Describe what happened or how we can help. Please do not include sensitive medical reports or passwords."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={!SUPPORT_SUBMISSION_ENABLED}
              className="rounded-[var(--radius-md)] text-base"
              required
            />
          </div>

          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="support-website">Website</label>
            <input
              id="support-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            disabled={!SUPPORT_SUBMISSION_ENABLED}
            className="h-12 w-full gap-2 text-base sm:w-auto sm:px-6"
          >
            <Send className="size-4" aria-hidden="true" />
            Support submission unavailable
          </Button>
        </form>

        <section className="surface-calm flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <LifeBuoy className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">
              Looking for immediate answers on privacy, security, or AI summaries?
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/#faq" className="text-primary hover:underline">
              Read FAQs
            </Link>
            <Link href="/security" className="text-primary hover:underline">
              Security
            </Link>
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
