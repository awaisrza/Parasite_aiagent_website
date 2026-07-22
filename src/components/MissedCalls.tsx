"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const costs = [
  {
    label: "Missed opportunities",
    value: "62%",
    detail: "of callers hang up after one unanswered ring cycle",
    visual: "rings",
  },
  {
    label: "Slow response",
    value: "14m",
    detail: "average callback delay during business hours",
    visual: "delay",
  },
  {
    label: "Long wait times",
    value: "8:40",
    detail: "mean hold time before a live agent is free",
    visual: "wait",
  },
  {
    label: "Staffing cost",
    value: "3.2×",
    detail: "spend to cover nights, weekends, and overflow",
    visual: "cost",
  },
  {
    label: "Lost revenue",
    value: "$48k",
    detail: "monthly leakage from unanswered sales calls",
    visual: "revenue",
  },
];

function CostVisual({ type }: { type: string }) {
  if (type === "rings") {
    return (
      <div className="relative flex h-16 items-center justify-center">
        <span className="absolute h-10 w-10 animate-ring rounded-full border border-danger/50" />
        <span
          className="absolute h-10 w-10 animate-ring rounded-full border border-danger/40"
          style={{ animationDelay: "0.7s" }}
        />
        <span className="relative h-3 w-3 rounded-full bg-danger" />
      </div>
    );
  }

  if (type === "delay") {
    return (
      <div className="flex h-16 items-end gap-1 px-2">
        {[28, 42, 35, 58, 48, 72, 64].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-warning/70"
            style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }}
          />
        ))}
      </div>
    );
  }

  if (type === "wait") {
    return (
      <div className="flex h-16 items-center gap-1.5 px-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="h-2 flex-1 rounded-full bg-foreground/15"
            style={{ opacity: i < 9 ? 0.2 : 0.7 }}
          />
        ))}
      </div>
    );
  }

  if (type === "cost") {
    return (
      <div className="flex h-16 items-end justify-center gap-3">
        <div className="w-8 rounded-t-md bg-foreground/15" style={{ height: "35%" }} />
        <div className="w-8 rounded-t-md bg-danger/70" style={{ height: "90%" }} />
        <div className="w-8 rounded-t-md bg-foreground/20" style={{ height: "50%" }} />
      </div>
    );
  }

  return (
    <div className="relative flex h-16 items-center justify-center">
      <svg viewBox="0 0 120 48" className="h-12 w-full text-danger/80" aria-hidden>
        <path
          d="M4 10 C24 10, 28 38, 48 38 C68 38, 72 8, 92 8 C104 8, 110 20, 116 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function MissedCalls() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The cost of silence"
          title="Businesses lose customers between rings."
          description="Every unanswered call is a missed booking, a colder lead, and another reason to call your competitor."
          serif
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {costs.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.05}>
              <motion.article
                className="surface group flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-border-strong"
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <CostVisual type={item.visual} />
                <p className="mt-5 font-display text-3xl tracking-tight text-foreground">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">{item.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.detail}</p>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
