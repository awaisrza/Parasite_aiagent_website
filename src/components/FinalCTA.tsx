"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";

export function FinalCTA() {
  return (
    <section id="demo" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,108,255,0.2),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px hairline" />
            <div className="relative max-w-2xl">
              <p className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Scale conversations, not headcount.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                We’ll run Parasaite against your use case — inbound, outbound, or
                both — and leave you with a clear rollout plan.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="mailto:sales@parasaite.ai">
                  Book a demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="mailto:sales@parasaite.ai" variant="secondary">
                  Contact sales
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
