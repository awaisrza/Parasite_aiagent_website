"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const metrics = [
  { label: "Calls handled", value: "12,840", delta: "+18%" },
  { label: "Bookings", value: "3,112", delta: "+24%" },
  { label: "Revenue influenced", value: "$1.8M", delta: "+31%" },
  { label: "Conversion rate", value: "41%", delta: "+6 pts" },
  { label: "Avg call time", value: "2m 14s", delta: "−22s" },
  { label: "Lead score avg", value: "78", delta: "+9" },
  { label: "CSAT", value: "4.7", delta: "+0.3" },
  { label: "Cost savings", value: "38%", delta: "vs staffed" },
];

const bars = [42, 55, 48, 70, 64, 88, 76, 92, 80, 95, 86, 98];

export function Analytics() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Analytics"
          title="See the business impact of every conversation."
          description="Track volume, bookings, conversion, and savings from one enterprise view — built for operators, not vanity charts."
          serif
        />

        <FadeIn>
          <div className="surface-elevated overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div>
                <p className="font-display text-lg font-medium text-foreground">
                  Operations dashboard
                </p>
                <p className="text-sm text-muted">Last 30 days · All agents</p>
              </div>
              <div className="flex gap-2">
                {["Calls", "Revenue", "Agents"].map((tab, i) => (
                  <span
                    key={tab}
                    className={`rounded-md px-3 py-1.5 text-xs ${
                      i === 0
                        ? "bg-accent-soft text-accent"
                        : "border border-border text-muted"
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  className="bg-background p-5"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <p className="text-xs text-muted">{metric.label}</p>
                  <p className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-success">{metric.delta}</p>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-border p-5 sm:p-6">
              <p className="mb-4 text-xs uppercase tracking-[0.16em] text-muted">
                Call volume
              </p>
              <div className="flex h-36 items-end gap-1.5 sm:gap-2">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-sm bg-accent/80"
                    initial={reduceMotion ? false : { height: "12%" }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: i * 0.04 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
