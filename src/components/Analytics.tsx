"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FadeIn } from "./ui/FadeIn";

const metrics = [
  { label: "Calls today", value: 284, prefix: "", suffix: "", delta: "+18%" },
  { label: "Qualified leads", value: 117, prefix: "", suffix: "", delta: "+24%" },
  { label: "Appointments booked", value: 68, prefix: "", suffix: "", delta: "+31%" },
  { label: "Revenue influenced", value: 1.8, prefix: "$", suffix: "M", delta: "+22%" },
  { label: "Active AI agents", value: 12, prefix: "", suffix: "", delta: "All online" },
  { label: "Avg call duration", value: 134, prefix: "", suffix: "s", delta: "−22s" },
  { label: "Customer satisfaction", value: 4.7, prefix: "", suffix: "", delta: "+0.3" },
  { label: "Transfer rate", value: 9, prefix: "", suffix: "%", delta: "Warm only" },
];

const timeline = [
  { t: "09:14", event: "Inbound answered", detail: "Home Services · Storm inspection" },
  { t: "09:16", event: "Lead scored 94", detail: "Budget confirmed · Ready to book" },
  { t: "09:17", event: "Appointment booked", detail: "Thu 2:00 PM · Calendar synced" },
  { t: "09:17", event: "CRM updated", detail: "HubSpot deal created" },
];

const bars = [42, 55, 48, 70, 64, 88, 76, 92, 80, 95, 86, 98];

function CountUp({
  value,
  prefix,
  suffix,
  decimals = 0,
}: {
  value: number;
  prefix: string;
  suffix: string;
  decimals?: number;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  const text =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

export function Analytics() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The dashboard"
          title="What operators see after the call."
          description="Calls, bookings, revenue, and satisfaction — believable sample data from a live Parasite workspace."
          serif
        />

        <FadeIn>
          <div className="surface-elevated overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div>
                <p className="font-display text-lg font-medium text-foreground">
                  Operations dashboard
                </p>
                <p className="text-sm text-muted">Today · All agents · Live</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ring rounded-full bg-success" />
                  <span className="relative h-2 w-2 rounded-full bg-success" />
                </span>
                <span className="text-xs text-muted">12 agents online</span>
              </div>
            </div>

            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  className="bg-background p-5 transition-colors hover:bg-surface"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <p className="text-xs text-muted">{metric.label}</p>
                  <p className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground">
                    <CountUp
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      decimals={metric.value % 1 !== 0 ? 1 : 0}
                    />
                  </p>
                  <p className="mt-1 text-xs text-success">{metric.delta}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-px border-t border-border bg-border lg:grid-cols-[1.2fr_0.8fr]">
              <div className="bg-background p-5 sm:p-6">
                <p className="mb-4 text-[11px] uppercase tracking-[0.16em] text-muted">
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

              <div className="bg-background p-5 sm:p-6">
                <p className="mb-4 text-[11px] uppercase tracking-[0.16em] text-muted">
                  Conversation timeline
                </p>
                <ol className="space-y-3">
                  {timeline.map((item, i) => (
                    <motion.li
                      key={`${item.t}-${item.event}`}
                      className="flex gap-3"
                      initial={reduceMotion ? false : { opacity: 0, x: 8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.08 * i }}
                    >
                      <span className="w-10 shrink-0 font-mono text-xs tabular-nums text-muted">
                        {item.t}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.event}</p>
                        <p className="text-xs text-muted">{item.detail}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
