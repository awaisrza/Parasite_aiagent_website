"use client";

import { FadeIn } from "./ui/FadeIn";

const logos = [
  "Northline Solar",
  "Harbor Realty",
  "Atlas Care",
  "Summit Auto",
  "Fieldwork Co",
  "Ledger Agency",
  "Brightpath Legal",
  "Cove Hospitality",
];

const trust = [
  { value: "99.95%", label: "Uptime" },
  { value: "<1s", label: "Answer time" },
  { value: "SOC 2", label: "In progress" },
  { value: "24/7", label: "Coverage" },
];

export function TrustedBy() {
  const loop = [...logos, ...logos];

  return (
    <section className="border-y border-border" aria-label="Trusted by businesses">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="mb-7 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            Trusted by teams who can&apos;t miss a call
          </p>
        </FadeIn>
      </div>
      <div className="relative overflow-hidden pb-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28" />
        <div className="animate-marquee flex w-max gap-12 px-6">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-sm font-medium tracking-tight text-foreground/28 whitespace-nowrap sm:text-[15px]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {trust.map((item) => (
            <div key={item.label} className="bg-background px-4 py-5 text-center sm:py-6">
              <p className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
