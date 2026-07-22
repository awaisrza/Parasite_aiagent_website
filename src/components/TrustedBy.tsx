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

export function TrustedBy() {
  const loop = [...logos, ...logos];

  return (
    <section className="border-y border-border py-10" aria-label="Trusted by businesses">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Trusted by teams who can&apos;t miss a call
          </p>
        </FadeIn>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28" />
        <div className="animate-marquee flex w-max gap-12 px-6">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-sm font-medium tracking-tight text-foreground/30 whitespace-nowrap sm:text-[15px]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
