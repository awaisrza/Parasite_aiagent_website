"use client";

import {
  Brain,
  GitBranch,
  Headphones,
  Mic,
  PhoneIncoming,
  PhoneOutgoing,
  RefreshCw,
  Shuffle,
  BarChart3,
  BookOpen,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const capabilities = [
  {
    icon: Mic,
    title: "Natural conversations",
    line: "Pacing, filler tolerance, and turn-taking that feel human.",
  },
  {
    icon: Shuffle,
    title: "Interrupt handling",
    line: "Callers can cut in. The agent recovers without restarting.",
  },
  {
    icon: Brain,
    title: "Memory",
    line: "Prior calls and preferences carry into the next conversation.",
  },
  {
    icon: BookOpen,
    title: "Knowledge base",
    line: "Ground every answer in your docs, policies, and playbooks.",
  },
  {
    icon: Headphones,
    title: "Call transfers",
    line: "Warm handoffs with transcript, score, and recommended next step.",
  },
  {
    icon: PhoneOutgoing,
    title: "Outbound calling",
    line: "Sales follow-ups and reactivation that book, not just leave voicemail.",
  },
  {
    icon: PhoneIncoming,
    title: "Inbound calling",
    line: "Reception, support, and after-hours coverage that never sleeps.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    line: "See conversion, handle time, and revenue tied to every agent.",
  },
  {
    icon: GitBranch,
    title: "Workflow automation",
    line: "Branch logic for qualification, booking, and escalation paths.",
  },
  {
    icon: RefreshCw,
    title: "Voice personalization",
    line: "Match brand tone — calm clinic desk or high-energy sales floor.",
  },
];

export function Capabilities() {
  return (
    <section className="border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Built for real phone conversations."
          description="The mechanics that make AI voice agents trustworthy on the line — not just impressive in a demo."
          serif
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={i * 0.03}>
                <article className="group flex h-full flex-col bg-background p-5 transition-colors hover:bg-surface sm:p-6">
                  <Icon className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-5 font-display text-[15px] font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.line}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
