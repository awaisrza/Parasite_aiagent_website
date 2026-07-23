"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

function ConversationIntelligence() {
  const reduceMotion = useReducedMotion();
  const [score, setScore] = useState(reduceMotion ? 86 : 58);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setScore((s) => (s >= 86 ? 58 : s + 2));
    }, 120);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="surface-elevated flex h-full flex-col rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Conversation intelligence
      </p>
      <p className="mt-2 font-display text-lg font-medium text-foreground">
        Intent, sentiment, fit — live
      </p>
      <div className="mt-6 grid grid-cols-3 gap-2">
        {[
          { label: "Intent", value: "Book" },
          { label: "Sentiment", value: "Positive" },
          { label: "Score", value: String(score) },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-black/20 px-3 py-3"
          >
            <p className="text-[11px] text-muted">{item.label}</p>
            <p className="mt-1 font-display text-base text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="h-full rounded-full bg-accent"
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.25 }}
        />
      </div>
      <p className="mt-3 text-xs text-muted">Lead ready for close or warm transfer</p>
    </div>
  );
}

function VoiceAnalytics() {
  const bars = [36, 52, 44, 68, 58, 82, 70, 90, 76, 88, 94, 80];

  return (
    <div className="surface-elevated flex h-full flex-col rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Voice analytics
      </p>
      <p className="mt-2 font-display text-lg font-medium text-foreground">
        Call quality & pace
      </p>
      <div className="mt-6 flex h-28 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-sm bg-accent/75"
            initial={{ height: "12%" }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.03 }}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-between text-xs text-muted">
        <span>Avg handle 2m 14s</span>
        <span>Interrupt recovery 98%</span>
      </div>
    </div>
  );
}

function WorkflowBuilder() {
  const nodes = [
    { label: "Answer", x: "8%", y: "50%" },
    { label: "Qualify", x: "36%", y: "28%" },
    { label: "Book", x: "36%", y: "72%" },
    { label: "CRM", x: "64%", y: "50%" },
    { label: "Transfer", x: "90%", y: "50%" },
  ];

  return (
    <div className="surface-elevated flex h-full flex-col rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Multi-agent workflow
      </p>
      <p className="mt-2 font-display text-lg font-medium text-foreground">
        Design the call once
      </p>
      <div className="relative mt-5 h-40 overflow-hidden rounded-xl border border-border bg-black/20">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <line x1="8%" y1="50%" x2="36%" y2="28%" stroke="rgba(59,108,255,0.35)" strokeWidth="1.5" />
          <line x1="8%" y1="50%" x2="36%" y2="72%" stroke="rgba(59,108,255,0.35)" strokeWidth="1.5" />
          <line x1="36%" y1="28%" x2="64%" y2="50%" stroke="rgba(59,108,255,0.35)" strokeWidth="1.5" />
          <line x1="36%" y1="72%" x2="64%" y2="50%" stroke="rgba(59,108,255,0.35)" strokeWidth="1.5" />
          <line x1="64%" y1="50%" x2="90%" y2="50%" stroke="rgba(59,108,255,0.35)" strokeWidth="1.5" />
        </svg>
        {nodes.map((node, i) => (
          <motion.div
            key={node.label}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-[#111114]/95 px-2.5 py-1.5 text-[11px] text-foreground backdrop-blur"
            style={{ left: node.x, top: node.y }}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * i }}
          >
            {node.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TransferPanel() {
  const steps = [
    { title: "AI agent", detail: "Context pack assembled" },
    { title: "Warm transfer", detail: "Ringing sales line" },
    { title: "Human rep", detail: "Full transcript + score" },
  ];

  return (
    <div className="surface-elevated flex h-full flex-col rounded-2xl p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
        Call transfer
      </p>
      <p className="mt-2 font-display text-lg font-medium text-foreground">
        Humans join with context
      </p>
      <div className="mt-6 space-y-3">
        {steps.map((step, i) => (
          <FadeIn key={step.title} delay={i * 0.08}>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-white/[0.02] px-4 py-3">
              <span className="mt-0.5 font-mono text-[11px] text-accent">0{i + 1}</span>
              <div>
                <p className="text-sm font-medium text-foreground">{step.title}</p>
                <p className="text-xs text-muted">{step.detail}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

export function Capabilities() {
  return (
    <section className="section-pad border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Built into the call"
          title="Product surfaces — not feature cards."
          description="The mechanics that make conversations trustworthy on the line, shown as they actually appear."
          serif
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <FadeIn>
            <ConversationIntelligence />
          </FadeIn>
          <FadeIn delay={0.06}>
            <VoiceAnalytics />
          </FadeIn>
          <FadeIn delay={0.1}>
            <WorkflowBuilder />
          </FadeIn>
          <FadeIn delay={0.14}>
            <TransferPanel />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
