"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Calendar,
  Database,
  Phone,
  PhoneIncoming,
  UserRound,
} from "lucide-react";

const beats = [
  {
    title: "The call arrives",
    line: "A customer rings. No hold music. No voicemail.",
    status: "Incoming · +1 (415) 555-0148",
    icon: PhoneIncoming,
  },
  {
    title: "Parasite answers",
    line: "Natural greeting in your brand voice — under a second.",
    status: "AI online · Listening",
    icon: Phone,
  },
  {
    title: "The conversation",
    line: "Intent understood. Interruptions handled. Context kept.",
    status: "“I’d like to book an appointment.”",
    icon: UserRound,
  },
  {
    title: "The lead is qualified",
    line: "Budget, urgency, and fit confirmed while the call is warm.",
    status: "Qualify · Ready",
    icon: UserRound,
  },
  {
    title: "The appointment is booked",
    line: "Live availability checked. Slot reserved. Confirmation sent.",
    status: "Thu · 2:00 PM confirmed",
    icon: Calendar,
  },
  {
    title: "The CRM updates",
    line: "Contact, notes, and next step written before hang-up.",
    status: "Deal created",
    icon: Database,
  },
  {
    title: "A human joins if needed",
    line: "Warm transfer with transcript, score, and recommended next step.",
    status: "Transfer · Sales ready",
    icon: Phone,
  },
];

function useActiveBeat(progress: MotionValue<number>, reduceMotion: boolean) {
  const [active, setActive] = useState(reduceMotion ? beats.length - 1 : 0);

  useMotionValueEvent(progress, "change", (v) => {
    const i = Math.min(beats.length - 1, Math.max(0, Math.floor(v * beats.length)));
    setActive(i);
  });

  useEffect(() => {
    if (reduceMotion) setActive(beats.length - 1);
  }, [reduceMotion]);

  return active;
}

function BeatRow({
  index,
  active,
  label,
  value,
  Icon,
}: {
  index: number;
  active: number;
  label: string;
  value: string;
  Icon: typeof Phone;
}) {
  const done = index <= active;
  const isActive = index === active;

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-300 ${
        isActive
          ? "border-accent/35 bg-accent-soft"
          : done
            ? "border-border bg-white/[0.03]"
            : "border-transparent opacity-35"
      }`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${isActive || done ? "text-accent" : "text-muted"}`}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-muted">{label}</p>
        <p className="truncate text-sm text-foreground">{value}</p>
      </div>
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full bg-success transition-opacity ${
          done ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export function CallStory() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const active = useActiveBeat(scrollYProgress, !!reduceMotion);
  const beat = beats[active];
  const opacity = useTransform(scrollYProgress, [0, 0.06, 0.94, 1], [0.55, 1, 1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.1], [18, 0]);

  return (
    <section id="how-it-works" className="border-y border-border">
      <div ref={ref} className={reduceMotion ? "relative" : "relative h-[280vh]"}>
        <div
          className={
            reduceMotion
              ? "py-24 lg:py-32"
              : "sticky top-0 flex min-h-screen items-center py-20"
          }
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl lg:mb-12">
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                The sequence
              </p>
              <h2 className="font-serif text-[2rem] font-medium tracking-tight text-foreground sm:text-4xl lg:text-[3.15rem] lg:leading-[1.08]">
                One call. The whole business moves.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Scroll through what happens when Parasite picks up — from first ring to
                booked appointment and a CRM that already knows.
              </p>
            </div>

            <motion.div
              style={reduceMotion ? undefined : { opacity, y }}
              className="surface-elevated overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inset-0 animate-ring rounded-full bg-success" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-success" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">Live sequence</p>
                    <p className="text-xs text-muted">One call · End to end</p>
                  </div>
                </div>
                <p className="font-mono text-xs text-muted">
                  {reduceMotion ? "Complete" : "Scroll to play"}
                </p>
              </div>

              <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="border-b border-border p-6 lg:border-b-0 lg:border-r lg:p-8">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                    Step 0{active + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
                    {beat.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                    {beat.line}
                  </p>
                  <div className="mt-8 rounded-xl border border-border bg-black/25 px-4 py-3">
                    <p className="text-xs text-muted">Status</p>
                    <p className="mt-1 font-mono text-sm text-foreground">{beat.status}</p>
                  </div>
                  <div className="mt-6 flex gap-1.5">
                    {beats.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          i <= active ? "bg-accent" : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 bg-black/25 p-5 lg:p-6">
                  {beats.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <BeatRow
                        key={item.title}
                        index={i}
                        active={active}
                        label={item.title}
                        value={item.status}
                        Icon={Icon}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
