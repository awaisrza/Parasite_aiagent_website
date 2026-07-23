"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Database,
  FileText,
  Phone,
  PhoneIncoming,
  UserRound,
} from "lucide-react";
import { Button } from "./ui/Button";

type CallPhase = "ringing" | "live" | "summary";

const transcript = [
  {
    who: "caller" as const,
    text: "Hi — I need a roof inspection this week if possible.",
  },
  {
    who: "ai" as const,
    text: "Happy to help. Full inspection or storm damage?",
  },
  {
    who: "caller" as const,
    text: "Storm damage. Thursday afternoon works best.",
  },
  {
    who: "ai" as const,
    text: "Thursday at 2:00 PM is open. Booked and confirmed.",
  },
];

const workspaceSteps = [
  { icon: UserRound, label: "Qualification", value: "Score 86 · Ready" },
  { icon: Calendar, label: "Calendar", value: "Thu · 2:00 PM reserved" },
  { icon: Database, label: "CRM", value: "Lead updated in HubSpot" },
  { icon: Phone, label: "Transfer", value: "Available if requested" },
  { icon: FileText, label: "Summary", value: "Call notes drafted" },
];

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-7 items-end gap-[3px]" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-accent ${active ? "animate-wave" : ""}`}
          style={{
            height: `${26 + ((i * 17) % 74)}%`,
            animationDelay: `${i * 0.045}s`,
            animationDuration: `${0.65 + (i % 4) * 0.12}s`,
            opacity: active ? 0.55 + (i % 5) * 0.08 : 0.22,
          }}
        />
      ))}
    </div>
  );
}

function LiveCallPanel() {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<CallPhase>(reduceMotion ? "summary" : "ringing");
  const [visibleCount, setVisibleCount] = useState(reduceMotion ? transcript.length : 0);
  const [typedText, setTypedText] = useState("");
  const [workspaceIndex, setWorkspaceIndex] = useState(
    reduceMotion ? workspaceSteps.length - 1 : -1,
  );
  const [seconds, setSeconds] = useState(reduceMotion ? 94 : 0);
  const [score, setScore] = useState(reduceMotion ? 86 : 42);
  const [status, setStatus] = useState<"listening" | "reasoning" | "speaking" | "complete">(
    reduceMotion ? "complete" : "listening",
  );

  useEffect(() => {
    if (reduceMotion) {
      setTypedText(transcript[transcript.length - 1]?.text ?? "");
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });

    const typeLine = (text: string) =>
      new Promise<void>((resolve) => {
        let i = 0;
        setTypedText("");
        const id = setInterval(() => {
          i += 1;
          setTypedText(text.slice(0, i));
          if (i >= text.length) {
            clearInterval(id);
            resolve();
          }
        }, 16);
        intervals.push(id);
      });

    const run = async () => {
      while (!cancelled) {
        setPhase("ringing");
        setVisibleCount(0);
        setTypedText("");
        setWorkspaceIndex(-1);
        setSeconds(0);
        setScore(42);
        setStatus("listening");

        await wait(1600);
        if (cancelled) return;

        setPhase("live");
        const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
        intervals.push(tick);

        for (let i = 0; i < transcript.length; i++) {
          if (cancelled) return;
          setStatus("reasoning");
          await wait(600);
          if (cancelled) return;

          setStatus("speaking");
          setVisibleCount(i);
          await typeLine(transcript[i].text);
          if (cancelled) return;

          setVisibleCount(i + 1);
          setTypedText("");
          setWorkspaceIndex((w) => Math.min(w + 1, workspaceSteps.length - 1));
          setScore((s) => Math.min(86, s + 11));
          setStatus("listening");
          await wait(400);
        }

        if (cancelled) return;
        setWorkspaceIndex(workspaceSteps.length - 1);
        setScore(86);
        setStatus("complete");
        setPhase("summary");
        clearInterval(tick);
        await wait(3500);
      }
    };

    void run();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, [reduceMotion]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const typingIndex = status === "speaking" ? visibleCount : -1;

  return (
    <div className="relative" id="product">
      <div className="absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(59,108,255,0.18),transparent_68%)]" />
      <div className="surface-elevated relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              {phase === "live" ? (
                <span className="absolute inset-0 animate-ring rounded-full bg-success" />
              ) : null}
              <span
                className={`relative h-2.5 w-2.5 rounded-full ${
                  phase === "ringing"
                    ? "bg-warning"
                    : phase === "summary"
                      ? "bg-muted"
                      : "bg-success"
                }`}
              />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                {phase === "ringing"
                  ? "Incoming call"
                  : phase === "summary"
                    ? "Call complete"
                    : "Live call"}
              </p>
              <p className="text-xs text-muted">Inbound · Home Services · AI answering</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm tabular-nums text-foreground">
              {phase === "ringing" ? "00:00" : `${mins}:${secs}`}
            </p>
            <p className="text-[11px] uppercase tracking-wider text-muted">
              {phase === "ringing" ? "Ringing" : phase === "summary" ? "Ended" : "Live"}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          {/* Left: conversation */}
          <div className="flex h-[460px] flex-col border-b border-border p-5 lg:border-b-0 lg:border-r">
            {phase === "ringing" ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <span className="absolute inset-0 animate-ring rounded-full border border-accent/40" />
                  <span
                    className="absolute inset-0 animate-ring rounded-full border border-accent/25"
                    style={{ animationDelay: "0.6s" }}
                  />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-border bg-accent-soft">
                    <PhoneIncoming className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="font-display text-lg text-foreground">+1 (415) 555-0148</p>
                  <p className="mt-1 text-sm text-muted">AI answering in &lt;1s</p>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
                  <Waveform active={phase === "live" && status === "listening"} />
                  <span className="rounded-md border border-border bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted">
                    {status === "complete"
                      ? "Complete"
                      : status === "reasoning"
                        ? "Reasoning…"
                        : status === "speaking"
                          ? "Speaking"
                          : "Listening"}
                  </span>
                </div>

                <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden">
                  {transcript.slice(0, visibleCount).map((line, i) => (
                    <div
                      key={`done-${i}`}
                      className={`flex ${line.who === "ai" ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
                          line.who === "ai"
                            ? "rounded-tl-md border border-border bg-white/[0.04] text-foreground"
                            : "rounded-tr-md bg-accent text-white"
                        }`}
                      >
                        {line.text}
                      </div>
                    </div>
                  ))}

                  {typingIndex >= 0 && typingIndex < transcript.length ? (
                    <div
                      className={`flex ${
                        transcript[typingIndex].who === "ai" ? "justify-start" : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
                          transcript[typingIndex].who === "ai"
                            ? "rounded-tl-md border border-border bg-white/[0.04] text-foreground"
                            : "rounded-tr-md bg-accent text-white"
                        }`}
                      >
                        {typedText}
                        <span className="animate-caret ml-0.5 inline-block w-[2px] translate-y-px bg-current align-middle">
                          &nbsp;
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-3 h-[64px] shrink-0">
                  {status === "reasoning" ? (
                    <div className="flex h-full items-center gap-2 text-xs text-muted">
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
                  ) : phase === "summary" ? (
                    <div className="flex h-full flex-col justify-center rounded-xl border border-border bg-black/25 px-3.5 py-2">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                        Call summary
                      </p>
                      <p className="mt-1 text-sm leading-snug text-foreground">
                        Storm inspection booked Thu 2:00 PM · Score 86 · HubSpot updated
                      </p>
                    </div>
                  ) : null}
                </div>
              </>
            )}
          </div>

          {/* Right: workspace — single list, active row highlighted */}
          <div className="flex h-[460px] flex-col bg-black/25 p-5">
            <div className="mb-4 flex shrink-0 items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Agent workspace
              </p>
              <p className="font-mono text-xs tabular-nums text-accent">Score {score}</p>
            </div>

            <div className="flex min-h-0 flex-1 flex-col justify-center gap-2">
              {workspaceSteps.map((item, i) => {
                const done = i <= workspaceIndex;
                const active = i === workspaceIndex && workspaceIndex >= 0;
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-300 ${
                      active
                        ? "border-accent/35 bg-accent-soft"
                        : done
                          ? "border-border bg-white/[0.03]"
                          : "border-transparent opacity-40"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active || done ? "text-accent" : "text-muted"
                      }`}
                    />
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
    <section id="top" className="relative overflow-hidden pt-28 pb-20 lg:pt-40 lg:pb-32">
      <div className="atmosphere pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-8 lg:pt-2">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-serif text-5xl tracking-tight text-foreground sm:text-6xl lg:text-[5rem] lg:leading-[0.92]">
            Parasite
          </p>
          <h1 className="mt-8 max-w-xl font-display text-[1.85rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Every call answered.
            <span className="mt-1 block text-muted">Every lead handled.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            AI voice agents that take inbound calls, qualify leads, book
            appointments, and update your CRM — without adding headcount.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#demo">
              Book a demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#how-it-works" variant="secondary">
              Watch a live call
            </Button>
          </div>
          <p className="mt-8 text-xs tracking-wide text-muted">
            Average answer time under one second · Works with your CRM
          </p>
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
