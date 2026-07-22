"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";

const steps = [
  {
    title: "Call arrives",
    detail: "Inbound ring or outbound dial — answered in under a second.",
    status: "Incoming · +1 (415) 555-0148",
  },
  {
    title: "AI answers",
    detail: "Natural greeting in your brand voice. No hold music. No voicemail.",
    status: "Agent online · Listening",
  },
  {
    title: "Conversation",
    detail: "Understands intent, handles interruptions, and keeps context.",
    status: "Intent: Book inspection",
  },
  {
    title: "Knowledge retrieval",
    detail: "Pulls policies, pricing rules, and service area from your knowledge base.",
    status: "Matched 3 documents",
  },
  {
    title: "Lead qualification",
    detail: "Asks the right questions. Scores readiness before your team spends time.",
    status: "Score 86 · Budget confirmed",
  },
  {
    title: "Appointment booked",
    detail: "Checks live availability and reserves the slot automatically.",
    status: "Thu 2:00 PM confirmed",
  },
  {
    title: "CRM updated",
    detail: "Contact, notes, and outcome written before the call ends.",
    status: "HubSpot deal created",
  },
  {
    title: "Transfer if required",
    detail: "Warm handoff to a human with transcript, score, and next steps.",
    status: "Context pack ready",
  },
];

export function HowItWorks() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % steps.length);
    }, 2200);
    return () => clearInterval(id);
  }, [reduceMotion, inView]);

  const current = steps[active];

  return (
    <section id="how-it-works" className="border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <SectionHeading
          eyebrow="How Parasaite works"
          title="From first ring to closed loop."
          description="One conversation drives qualification, booking, CRM updates, and escalation — without a script falling apart."
          serif
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="relative max-h-[520px] space-y-2 overflow-y-auto pr-2">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-border" />
            {steps.map((step, i) => {
              const isActive = i === active;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative w-full rounded-xl border px-4 py-4 text-left transition-colors ${
                    isActive
                      ? "border-accent/35 bg-accent-soft"
                      : "border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <span
                    className={`absolute top-1/2 -left-[3px] h-2 w-2 -translate-y-1/2 rounded-full ${
                      isActive ? "bg-accent" : "bg-foreground/20"
                    }`}
                  />
                  <div className="flex items-baseline justify-between gap-3 pl-3">
                    <p
                      className={`font-display text-base font-medium ${
                        isActive ? "text-foreground" : "text-muted"
                      }`}
                    >
                      {step.title}
                    </p>
                    <span className="font-mono text-[11px] tabular-nums text-muted">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-3 text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="surface-elevated sticky top-28 h-fit overflow-hidden rounded-2xl p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              Live process
            </p>
            <motion.h3
              key={current.title}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
            >
              {current.title}
            </motion.h3>
            <motion.p
              key={current.detail}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 max-w-md text-base leading-relaxed text-muted"
            >
              {current.detail}
            </motion.p>

            <div className="mt-10 space-y-3">
              <div className="rounded-xl border border-border bg-black/25 p-4">
                <p className="text-xs text-muted">Status</p>
                <p className="mt-1 font-mono text-sm text-foreground">{current.status}</p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {steps.map((step, i) => (
                  <div
                    key={step.title}
                    className={`h-1.5 rounded-full transition-colors ${
                      i <= active ? "bg-accent" : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-8 text-sm text-muted">
              Your team focuses on closing — not answering the same questions twice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
