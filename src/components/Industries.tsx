"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const industries = [
  {
    name: "Healthcare",
    line: "Patient intake, appointment booking, insurance questions — without long hold times.",
    accent: "from-sky-500/20 to-transparent",
    metric: "42% fewer no-shows",
  },
  {
    name: "Real Estate",
    line: "Listing inquiries, showing schedules, and buyer qualification around the clock.",
    accent: "from-emerald-500/20 to-transparent",
    metric: "3× more showings booked",
  },
  {
    name: "Insurance",
    line: "Quote intake, policy questions, and claim routing with full audit trails.",
    accent: "from-blue-500/20 to-transparent",
    metric: "Same-day quote capture",
  },
  {
    name: "Automotive",
    line: "Service appointments, parts status, and dealership reception that never drops.",
    accent: "from-orange-500/15 to-transparent",
    metric: "Service bay utilization ↑",
  },
  {
    name: "Solar",
    line: "Lead screening, site-visit booking, and follow-up sequences that stay consistent.",
    accent: "from-amber-400/20 to-transparent",
    metric: "Higher install-ready leads",
  },
  {
    name: "Home Services",
    line: "Emergency triage, estimate booking, and after-hours coverage that wins jobs.",
    accent: "from-cyan-500/15 to-transparent",
    metric: "24/7 job capture",
  },
  {
    name: "Legal",
    line: "Intake screening, consult booking, and conflict checks before counsel spends time.",
    accent: "from-stone-400/20 to-transparent",
    metric: "Cleaner intake quality",
  },
  {
    name: "Finance",
    line: "Appointment setting, document reminders, and compliant first-line support.",
    accent: "from-teal-400/15 to-transparent",
    metric: "Faster client onboarding",
  },
  {
    name: "Education",
    line: "Enrollment inquiries, tour booking, and parent questions answered instantly.",
    accent: "from-rose-400/15 to-transparent",
    metric: "More campus tours set",
  },
  {
    name: "Hospitality",
    line: "Reservations, concierge FAQs, and guest recovery without front-desk overload.",
    accent: "from-amber-300/15 to-transparent",
    metric: "Higher direct bookings",
  },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industries" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industry solutions"
          title="Same platform. Different playbooks."
          description="Deploy agents tuned to the conversations your market already runs on the phone."
          serif
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <FadeIn>
            <div className="flex flex-wrap gap-2">
              {industries.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${
                    active === i
                      ? "border-accent/40 bg-accent-soft text-foreground"
                      : "border-border text-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="surface-elevated relative min-h-[280px] overflow-hidden rounded-2xl p-7 sm:p-9">
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${current.accent}`}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">
                    Playbook
                  </p>
                  <h3 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
                    {current.name}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                    {current.line}
                  </p>
                  <div className="mt-8 inline-flex rounded-lg border border-border bg-black/25 px-3.5 py-2 text-sm text-foreground">
                    {current.metric}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
