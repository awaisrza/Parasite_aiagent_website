"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const timeline = [
  { t: "0:02", label: "Call answered", detail: "Greeting + identity check" },
  { t: "0:18", label: "Intent detected", detail: "Book inspection" },
  { t: "0:41", label: "Knowledge lookup", detail: "Service area + slots" },
  { t: "1:05", label: "Lead qualified", detail: "Budget + timeline confirmed" },
  { t: "1:22", label: "Appointment booked", detail: "Thu 2:00 PM" },
  { t: "1:28", label: "CRM synced", detail: "HubSpot deal created" },
];

const surfaces = [
  {
    eyebrow: "AI Transcript",
    title: "Word-level clarity",
    body: "Live transcript with speaker labels, sentiment, and searchable history.",
  },
  {
    eyebrow: "Knowledge Search",
    title: "Answers from your docs",
    body: "Policies, pricing, and FAQs retrieved mid-call — never guessed.",
  },
  {
    eyebrow: "Lead Score",
    title: "Qualified before handoff",
    body: "Budget, urgency, and fit scored while the conversation is still warm.",
  },
  {
    eyebrow: "Workflow Builder",
    title: "Design once, run forever",
    body: "Branch greetings, qualification paths, booking rules, and escalations.",
  },
  {
    eyebrow: "Voice Settings",
    title: "Sound like your brand",
    body: "Pace, tone, and personality tuned to how your best agents speak.",
  },
  {
    eyebrow: "Conversation Memory",
    title: "Context that sticks",
    body: "Prior calls, preferences, and open tickets available on the next ring.",
  },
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
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            Conversation Timeline
          </p>
          <p className="mt-1 font-display text-lg font-medium text-foreground">
            One call, fully instrumented
          </p>
        </div>
        <span className="rounded-md border border-border px-2 py-1 text-[11px] text-muted">
          1:34
        </span>
      </div>
      <ol className="space-y-2.5">
        {timeline.map((step, i) => {
          const isActive = i === active || (reduceMotion && i <= 3);
          return (
            <li
              key={step.t}
              className={`relative flex gap-4 rounded-xl border px-3 py-3 transition-colors ${
                isActive
                  ? "border-accent/30 bg-accent-soft"
                  : "border-transparent"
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
      <p className="text-xs uppercase tracking-[0.16em] text-muted">
        Appointment Calendar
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
          row.map((open, ci) => (
            <motion.div
              key={`${ri}-${ci}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (ri * 5 + ci) * 0.03 }}
              className={`flex h-12 items-center justify-center rounded-lg border text-xs ${
                open && ri === 1 && ci === 3
                  ? "border-accent/40 bg-accent-soft text-accent"
                  : open
                    ? "border-border bg-white/[0.03] text-foreground"
                    : "border-transparent bg-white/[0.015] text-muted/50"
              }`}
            >
              {open ? (ri === 1 && ci === 3 ? "2:00" : "·") : ""}
            </motion.div>
          )),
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
      <p className="text-xs uppercase tracking-[0.16em] text-muted">CRM Integration</p>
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

export function ProductShowcase() {
  return (
    <section id="platform" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product"
          title="The interface explains the product."
          description="Purpose-built surfaces for transcripts, timelines, knowledge, scoring, calendars, and CRM — not screenshots of something else."
          serif
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <FadeIn className="lg:col-span-1">
            <CallTimeline />
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-1">
            <CalendarPanel />
          </FadeIn>
          <FadeIn delay={0.12} className="lg:col-span-1">
            <CrmPanel />
          </FadeIn>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {surfaces.map((item, i) => (
            <FadeIn key={item.eyebrow} delay={0.04 * i}>
              <article className="surface h-full rounded-2xl p-5 transition-colors hover:border-border-strong sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  {item.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
