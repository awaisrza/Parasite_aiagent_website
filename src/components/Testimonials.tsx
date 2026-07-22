"use client";

import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const quotes = [
  {
    quote:
      "We stopped losing weekend jobs. Parasaite books the appointment, updates HubSpot, and our crew shows up ready.",
    name: "Maya Chen",
    role: "COO, Fieldwork Co",
    initials: "MC",
  },
  {
    quote:
      "Outbound follow-ups used to sit in a queue. Now every warm lead gets a natural call within minutes — and we see who is ready to buy.",
    name: "Daniel Okonkwo",
    role: "VP Sales, Northline Solar",
    initials: "DO",
  },
  {
    quote:
      "The warm transfer is what sold us. When a patient needs a human, the nurse already has context. No repeating symptoms.",
    name: "Dr. Priya Nair",
    role: "Practice Director, Atlas Care",
    initials: "PN",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customers"
          title="Operators who trust Parasaite with the phone."
          description="Teams in home services, healthcare, and solar use Parasaite as frontline staff — not a science experiment."
          serif
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {quotes.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.08}>
              <figure className="surface flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <blockquote className="font-serif text-xl leading-snug tracking-tight text-foreground sm:text-[1.35rem]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5">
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
