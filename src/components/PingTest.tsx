"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ARENA } from "./BugHunt";

// "Ping Test": wait for the alert, then click as fast as you can.
// Five rounds; you get your p50 and best latency.

type State = "idle" | "waiting" | "go" | "early" | "result" | "done";
const ROUNDS = 5;
const BEST_KEY = "ping-best";

const verdict = (ms: number) =>
  ms < 200 ? "Edge-cached. Are you a CDN? ⚡" : ms < 260 ? "Low latency. Ship it 🚀" : ms < 330 ? "Within SLO ✅" : ms < 450 ? "A bit laggy, check the cache 🐢" : "Timeout. Is it DNS? It's always DNS 🌐";

export function PingTest() {
  const [state, setState] = useState<State>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState(0);
  const [best, setBest] = useState(0);
  const goAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setBest(Number(localStorage.getItem(BEST_KEY) || 0));
    return () => clearTimeout(timer.current);
  }, []);

  const arm = () => {
    setState("waiting");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      goAt.current = performance.now();
      setState("go");
    }, 1200 + Math.random() * 2600);
  };

  const start = () => {
    setTimes([]);
    arm();
  };

  const hit = () => {
    if (state === "waiting") {
      clearTimeout(timer.current);
      setState("early");
      return;
    }
    if (state === "go") {
      const ms = Math.round(performance.now() - goAt.current);
      const next = [...times, ms];
      setLast(ms);
      setTimes(next);
      if (next.length >= ROUNDS) {
        const top = Math.min(...next);
        setBest((b) => {
          const nb = b === 0 ? top : Math.min(b, top);
          localStorage.setItem(BEST_KEY, String(nb));
          return nb;
        });
        setState("done");
      } else {
        setState("result");
      }
    }
  };

  const sorted = [...times].sort((a, b) => a - b);
  const p50 = sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : 0;
  const bg =
    state === "waiting" ? "bg-red-500/15" : state === "go" ? "bg-emerald-400/25" : state === "early" ? "bg-amber-400/15" : "";

  return (
    <div className={`${ARENA} transition-colors duration-150 ${bg}`}>
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-ink/60 px-5 py-3 font-mono text-xs backdrop-blur md:text-sm">
        <span>
          round <span className="text-paper">{Math.min(times.length + (state === "done" ? 0 : 1), ROUNDS)}/{ROUNDS}</span>
        </span>
        <span className="flex gap-1.5">
          {Array.from({ length: ROUNDS }, (_, i) => (
            <span key={i} className={`h-2 w-6 rounded-full ${i < times.length ? "bg-accent" : "bg-white/10"}`} />
          ))}
        </span>
        <span className="text-mute">
          best <span className="text-paper">{best ? `${best}ms` : "—"}</span>
        </span>
      </div>

      <button
        type="button"
        onPointerDown={state === "waiting" || state === "go" ? hit : undefined}
        onClick={state === "idle" || state === "done" ? start : state === "result" || state === "early" ? arm : undefined}
        className="absolute inset-0 top-[49px] flex w-full flex-col items-center justify-center px-6 text-center outline-none"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={state + times.length}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col items-center"
          >
            {state === "idle" && (
              <>
                <p className="text-5xl">📟</p>
                <p className="mt-5 text-xl font-medium md:text-2xl">How fast is your on-call reflex?</p>
                <p className="mt-2 max-w-md text-mute">Wait for the screen to turn green, then tap as fast as you can. Five pings. Tap anywhere to begin.</p>
              </>
            )}
            {state === "waiting" && (
              <>
                <motion.p className="text-6xl" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 0.8 }}>
                  🔴
                </motion.p>
                <p className="mt-5 text-2xl font-semibold">Wait for it…</p>
              </>
            )}
            {state === "go" && (
              <>
                <p className="text-7xl">🟢</p>
                <p className="mt-5 text-4xl font-bold tracking-tight text-emerald-300">ALERT! TAP!</p>
              </>
            )}
            {state === "early" && (
              <>
                <p className="text-5xl">🙈</p>
                <p className="mt-5 text-2xl font-semibold">Too early. False alarm.</p>
                <p className="mt-2 text-mute">Tap to retry this round.</p>
              </>
            )}
            {state === "result" && (
              <>
                <p className="text-7xl font-semibold tracking-tighter tabular-nums">{last}<span className="text-3xl text-mute">ms</span></p>
                <p className="mt-3 text-accent">{verdict(last)}</p>
                <p className="mt-4 text-mute">Tap for the next ping.</p>
              </>
            )}
            {state === "done" && (
              <>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Latency report</p>
                <div className="mt-4 flex gap-10">
                  <div>
                    <p className="text-6xl font-semibold tracking-tighter tabular-nums">{p50}<span className="text-2xl text-mute">ms</span></p>
                    <p className="font-mono text-xs text-mute">p50</p>
                  </div>
                  <div>
                    <p className="text-6xl font-semibold tracking-tighter tabular-nums">{sorted[0]}<span className="text-2xl text-mute">ms</span></p>
                    <p className="font-mono text-xs text-mute">fastest</p>
                  </div>
                </div>
                <p className="mt-4 text-lg text-accent">{verdict(p50)}</p>
                <p className="mt-6 text-mute">Tap to run the benchmark again.</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </button>
    </div>
  );
}
