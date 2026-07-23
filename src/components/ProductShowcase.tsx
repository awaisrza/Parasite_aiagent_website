"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const timeline = [
  { t: "0:02", label: "Call answered", detail: "Greeting + identity check" },
  { t: "0:18", label: "Intent detected", detail: "Book inspection" },
  { t: "0:41", label: "Availability checked", detail: "Service area + slots" },
  { t: "1:05", label: "Lead qualified", detail: "Budget + timeline confirmed" },
  { t: "1:22", label: "Appointment booked", detail: "Thu 2:00 PM" },
  { t: "1:28", label: "CRM synced", detail: "HubSpot deal created" },
];

function CallTimeline() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setActive((i) => (i + 1) % timeline.length), 1700);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
            AI call timeline
          </p>
          <p className="mt-1 font-display text-lg font-medium text-foreground">
            One conversation, end to end
          </p>
        </div>
        <span className="rounded-md border border-border px-2 py-1 text-[11px] text-muted">
          1:34
        </span>
      </div>
      <ol className="space-y-2">
        {timeline.map((step, i) => {
          const isActive = i === active || (reduceMotion && i <= 3);
          return (
            <li
              key={step.t}
              className={`relative flex gap-4 rounded-xl border px-3 py-3 transition-colors duration-300 ${
                isActive ? "border-accent/30 bg-accent-soft" : "border-transparent"
              }`}
            >
              <span className="w-10 shrink-0 font-mono text-xs tabular-nums text-muted">
                {step.t}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{step.label}</p>
                <p className="text-xs text-muted">{step.detail}</p>
              </div>
              {isActive ? (
                <motion.span
                  layoutId="timeline-dot"
                  className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function CalendarPanel() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const slots = [
    [false, true, false, false, true],
    [true, false, true, true, false],
    [false, true, false, true, true],
  ];

  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Appointment scheduling
      </p>
      <p className="mt-1 font-display text-lg font-medium text-foreground">
        Booked while talking
      </p>
      <div className="mt-6 grid grid-cols-5 gap-2">
        {days.map((d) => (
          <div key={d} className="text-center text-[11px] text-muted">
            {d}
          </div>
        ))}
        {slots.flatMap((row, ri) =>
          row.map((open, ci) => {
            const booked = open && ri === 1 && ci === 3;
            return (
              <motion.div
                key={`${ri}-${ci}`}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (ri * 5 + ci) * 0.03 }}
                className={`flex h-12 items-center justify-center rounded-lg border text-xs ${
                  booked
                    ? "border-accent/40 bg-accent-soft text-accent"
                    : open
                      ? "border-border bg-white/[0.03] text-foreground"
                      : "border-transparent bg-white/[0.015] text-muted/50"
                }`}
              >
                {booked ? "2:00" : open ? "·" : ""}
              </motion.div>
            );
          }),
        )}
      </div>
      <p className="mt-5 text-xs text-muted">Synced to Google Calendar + HubSpot</p>
    </div>
  );
}

function CrmPanel() {
  const fields = [
    { label: "Contact", value: "Jordan Hale" },
    { label: "Intent", value: "Storm inspection" },
    { label: "Score", value: "86" },
    { label: "Next step", value: "On-site Thu 2:00" },
  ];

  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        CRM synchronization
      </p>
      <p className="mt-1 font-display text-lg font-medium text-foreground">
        Written before hang-up
      </p>
      <div className="mt-6 space-y-3">
        {fields.map((field, i) => (
          <motion.div
            key={field.label}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-between rounded-xl border border-border bg-white/[0.02] px-4 py-3"
          >
            <span className="text-xs text-muted">{field.label}</span>
            <span className="text-sm text-foreground">{field.value}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TranscriptPanel() {
  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Live transcript</p>
      <p className="mt-1 font-display text-lg font-medium text-foreground">
        Word-level clarity
      </p>
      <div className="mt-5 space-y-2.5">
        <div className="rounded-xl rounded-tr-md bg-accent px-3.5 py-2.5 text-sm text-white">
          Thursday afternoon works best.
        </div>
        <div className="rounded-xl rounded-tl-md border border-border bg-white/[0.04] px-3.5 py-2.5 text-sm text-foreground">
          Thursday at 2:00 PM is open. I’ve booked it.
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Searchable · Speaker labeled · Timestamped</p>
    </div>
  );
}

function VoiceSettingsPanel() {
  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Voice settings</p>
      <p className="mt-1 font-display text-lg font-medium text-foreground">
        Sound like your brand
      </p>
      <div className="mt-6 space-y-4">
        {[
          { label: "Pace", value: 62 },
          { label: "Warmth", value: 78 },
          { label: "Formality", value: 45 },
        ].map((row) => (
          <div key={row.label}>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-muted">{row.label}</span>
              <span className="tabular-nums text-foreground">{row.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ width: 0 }}
                whileInView={{ width: `${row.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MemoryPanel() {
  return (
    <div className="surface-elevated h-full rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Conversation memory
      </p>
      <p className="mt-1 font-display text-lg font-medium text-foreground">
        Context that sticks
      </p>
      <div className="mt-6 space-y-2">
        {[
          "Prior call · Mar 12 · Estimate sent",
          "Prefers afternoon appointments",
          "Open ticket · Roof leak follow-up",
        ].map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-border bg-white/[0.02] px-3.5 py-2.5 text-sm text-foreground"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section id="platform" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product"
          title="The interface explains the product."
          description="Purpose-built surfaces for timelines, calendars, CRM, transcripts, and voice — not screenshots of something else."
          serif
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <FadeIn>
            <CallTimeline />
          </FadeIn>
          <FadeIn delay={0.06}>
            <CalendarPanel />
          </FadeIn>
          <FadeIn delay={0.1}>
            <CrmPanel />
          </FadeIn>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FadeIn delay={0.04}>
            <TranscriptPanel />
          </FadeIn>
          <FadeIn delay={0.08}>
            <VoiceSettingsPanel />
          </FadeIn>
          <FadeIn delay={0.12}>
            <MemoryPanel />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
