"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Calendar, Database, Phone, UserRound } from "lucide-react";
import { Button } from "./ui/Button";

const transcript = [
  {
    who: "caller" as const,
    text: "Hi — I need a roof inspection this week if possible.",
  },
  {
    who: "ai" as const,
    text: "I can help with that. Are you looking for a full inspection or storm damage assessment?",
  },
  {
    who: "caller" as const,
    text: "Storm damage. Thursday afternoon works best.",
  },
  {
    who: "ai" as const,
    text: "Thursday at 2:00 PM is open. I’ve booked it and sent a confirmation.",
  },
];

const activityFeed = [
  { icon: UserRound, label: "Qualification", value: "Score 86 · Ready" },
  { icon: Calendar, label: "Calendar", value: "Thu · 2:00 PM reserved" },
  { icon: Database, label: "CRM", value: "Lead updated in HubSpot" },
  { icon: Phone, label: "Transfer", value: "Available if requested" },
];

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-8 items-end gap-[3px]" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-accent ${active ? "animate-wave" : ""}`}
          style={{
            height: `${26 + ((i * 17) % 74)}%`,
            animationDelay: `${i * 0.045}s`,
            animationDuration: `${0.65 + (i % 4) * 0.12}s`,
            opacity: active ? 0.55 + (i % 5) * 0.08 : 0.25,
          }}
        />
      ))}
    </div>
  );
}

function LiveCallPanel() {
  const reduceMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(1);
  const [activityIndex, setActivityIndex] = useState(0);
  const [seconds, setSeconds] = useState(38);
  const [thinking, setThinking] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleLines(transcript.length);
      setActivityIndex(activityFeed.length - 1);
      return;
    }

    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);

    const cycle = setInterval(() => {
      setThinking(true);
      setTimeout(() => {
        setThinking(false);
        setVisibleLines((n) =>
          n >= transcript.length ? transcript.length : n + 1,
        );
        setActivityIndex((i) => (i + 1) % activityFeed.length);
      }, 650);
    }, 2800);

    return () => {
      clearInterval(tick);
      clearInterval(cycle);
    };
  }, [reduceMotion]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const activeActivity = activityFeed[activityIndex];

  return (
    <div className="relative" id="product">
      <div className="absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(59,108,255,0.18),transparent_68%)]" />
      <div className="surface-elevated relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 animate-ring rounded-full bg-success" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">Incoming call</p>
              <p className="text-xs text-muted">Inbound · Home Services · AI answering</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm tabular-nums text-foreground">
              {mins}:{secs}
            </p>
            <p className="text-[11px] uppercase tracking-wider text-muted">Live</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_0.95fr]">
          <div className="flex flex-col border-b border-border p-5 lg:border-b-0 lg:border-r">
            <div className="mb-5 flex items-center justify-between gap-4">
              <Waveform active={!thinking} />
              <span className="min-w-[5.5rem] rounded-md border border-border bg-white/[0.03] px-2.5 py-1 text-center text-[11px] text-muted">
                {thinking ? "Reasoning…" : "Listening"}
              </span>
            </div>

            {/* Fixed height so message / thinking updates never shift the page */}
            <div className="flex h-[280px] flex-col">
              <div className="flex-1 space-y-3 overflow-hidden">
                {transcript.map((line, i) => {
                  const shown = i < visibleLines;
                  return (
                    <div
                      key={`${line.text}-${i}`}
                      className={`flex transition-opacity duration-300 ${
                        line.who === "ai" ? "justify-start" : "justify-end"
                      } ${shown ? "opacity-100" : "opacity-0"}`}
                      aria-hidden={!shown}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          line.who === "ai"
                            ? "rounded-tl-md border border-border bg-white/[0.04] text-foreground"
                            : "rounded-tr-md bg-accent text-white"
                        }`}
                      >
                        {line.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`mt-3 flex h-5 items-center gap-2 text-xs text-muted transition-opacity duration-200 ${
                  thinking ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={!thinking}
              >
                <span className="inline-flex gap-1">
                  <span className="h-1 w-1 animate-pulse-dot rounded-full bg-accent" />
                  <span
                    className="h-1 w-1 animate-pulse-dot rounded-full bg-accent"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="h-1 w-1 animate-pulse-dot rounded-full bg-accent"
                    style={{ animationDelay: "0.4s" }}
                  />
                </span>
                Checking calendar and CRM…
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col space-y-3 bg-black/25 p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Agent workspace
            </p>

            <div className="relative h-[72px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeActivity.label}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 rounded-xl border border-accent/30 bg-accent-soft p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <activeActivity.icon className="h-3.5 w-3.5 text-accent" />
                    <p className="text-xs text-accent">{activeActivity.label}</p>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-foreground">
                    {activeActivity.value}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              {activityFeed.map((item, i) => {
                const done = i <= activityIndex;
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                      done
                        ? "border-border bg-white/[0.03]"
                        : "border-transparent opacity-40"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${done ? "text-accent" : "text-muted"}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs text-muted">{item.label}</p>
                      <p className="truncate text-sm text-foreground">{item.value}</p>
                    </div>
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full bg-success transition-opacity ${
                        done ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="atmosphere pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-serif text-5xl tracking-tight text-foreground sm:text-6xl lg:text-[4.75rem] lg:leading-[0.95]">
            Parasite
          </p>
          <h1 className="mt-7 max-w-xl font-display text-3xl font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
            AI employees that answer the phone like your best agent.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Answer inbound calls, run outbound sales, qualify leads, book
            appointments, and update your CRM — around the clock.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#demo">
              Book a demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#how-it-works" variant="secondary">
              See how it works
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <LiveCallPanel />
        </motion.div>
      </div>
    </section>
  );
}
