"use client";

import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const quotes = [
  {
    quote:
      "We stopped losing weekend jobs. Parasite books the appointment, updates HubSpot, and our crew shows up ready.",
    name: "Maya Chen",
    role: "COO, Fieldwork Co",
    initials: "MC",
    result: "Weekend bookings up 34%",
  },
  {
    quote:
      "Outbound follow-ups used to sit in a queue. Now every warm lead gets a natural call within minutes — and we see who is ready to buy.",
    name: "Daniel Okonkwo",
    role: "VP Sales, Northline Solar",
    initials: "DO",
    result: "3× faster first touch",
  },
  {
    quote:
      "The warm transfer is what sold us. When a patient needs a human, the nurse already has context. No repeating symptoms.",
    name: "Dr. Priya Nair",
    role: "Practice Director, Atlas Care",
    initials: "PN",
    result: "Higher patient CSAT",
  },
];

export function Testimonials() {
  return (
    <section className="section-pad border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customers"
          title="Trusted with the phone line."
          description="Operators in home services, healthcare, and solar run Parasite as frontline staff — not a pilot they forget."
          serif
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {quotes.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.08}>
              <figure className="surface flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-border-strong sm:p-8">
                <p className="text-xs font-medium text-accent">{item.result}</p>
                <blockquote className="mt-4 font-serif text-xl leading-snug tracking-tight text-foreground sm:text-[1.4rem] sm:leading-snug">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-5 mt-8">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/[0.04] text-xs font-medium text-muted"
                    aria-hidden
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
