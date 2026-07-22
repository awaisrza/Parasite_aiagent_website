"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const faqs = [
  {
    q: "How quickly can we go live?",
    a: "Most teams launch a first agent in days — not months. We start from your call scripts, knowledge base, and calendar rules.",
  },
  {
    q: "Will callers know they’re speaking with AI?",
    a: "You control disclosure. Agents use natural pacing, interruption handling, and your brand voice so the experience feels like a capable receptionist — not a demo reel.",
  },
  {
    q: "What happens when a caller needs a human?",
    a: "Parasaite warm-transfers with full context: transcript, intent, sentiment, and CRM fields. Your rep never starts from zero.",
  },
  {
    q: "Can it book into our existing calendar?",
    a: "Yes. Agents check live availability, reserve slots, and send confirmations through the calendars and CRMs you already use.",
  },
  {
    q: "Is this only for inbound?",
    a: "No. The same platform runs outbound sales, follow-ups, and reactivation — with the same qualification and booking logic.",
  },
  {
    q: "How do you handle compliance and recordings?",
    a: "Recordings, transcripts, and data retention are configurable by workspace. We design for regulated industries from day one.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title="Straight answers."
            description="If it’s not here, we’ll cover it on the demo."
            serif
          />

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <FadeIn key={item.q} delay={i * 0.03}>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-medium text-foreground sm:text-lg">
                      {item.q}
                    </span>
                    <Plus
                      className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-10 text-sm leading-relaxed text-muted sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
