"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const systems = [
  "HubSpot",
  "Salesforce",
  "Twilio",
  "Telnyx",
  "Google Calendar",
  "Slack",
  "Zapier",
  "Make",
  "Deepgram",
  "ElevenLabs",
  "OpenAI",
  "Zoho",
  "Pipedrive",
  "Zendesk",
  "Calendly",
];

const syncSteps = [
  { title: "Call ends", detail: "Transcript + outcome captured" },
  { title: "Fields mapped", detail: "Name, intent, score, notes" },
  { title: "Record written", detail: "Contact + deal updated" },
  { title: "Team notified", detail: "Slack + email alerts" },
];

export function Integrations() {
  const rowA = systems.slice(0, 8);
  const rowB = systems.slice(7);

  return (
    <section id="integrations" className="border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Integrations"
            title="The call writes itself into your stack."
            description="Parasaite updates the systems your team already lives in — without copy-paste after every conversation."
            serif
          />

          <FadeIn delay={0.1}>
            <div className="surface-elevated rounded-2xl p-5 sm:p-6">
              <p className="mb-5 text-xs uppercase tracking-[0.16em] text-muted">
                Sync sequence
              </p>
              <div className="space-y-3">
                {syncSteps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    className="flex items-start gap-4 rounded-xl border border-border bg-white/[0.02] p-4"
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.45 }}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{step.title}</p>
                      <p className="mt-0.5 text-xs text-muted">{step.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="mt-14 space-y-3 overflow-hidden">
        {[rowA, rowB].map((row, rowIndex) => {
          const loop = [...row, ...row];
          return (
            <div key={rowIndex} className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />
              <div
                className="animate-marquee flex w-max gap-3 px-4"
                style={{
                  animationDuration: rowIndex === 0 ? "40s" : "48s",
                  animationDirection: rowIndex === 1 ? "reverse" : "normal",
                }}
              >
                {loop.map((name, i) => (
                  <span
                    key={`${name}-${i}`}
                    className="rounded-xl border border-border bg-surface px-5 py-3 text-sm text-muted whitespace-nowrap"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
