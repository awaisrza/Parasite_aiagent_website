"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";

export function FinalCTA() {
  return (
    <section id="demo" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,108,255,0.22),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px hairline" />
            <div className="relative max-w-2xl">
              <p className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
                Every conversation matters.
                <span className="mt-2 block text-muted">Let your AI handle the next one.</span>
              </p>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                We’ll run Parasite on your inbound or outbound use case — and leave you
                with a clear rollout plan.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="mailto:sales@parasite.ai">
                  Book a demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="mailto:sales@parasite.ai" variant="secondary">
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
