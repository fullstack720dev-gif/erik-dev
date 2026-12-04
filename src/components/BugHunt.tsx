"use client";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionHeading } from "./Reveal";

type Kind = "bug" | "feature";
type Entity = { id: number; kind: Kind; emoji: string; x: number; y: number; speed: number };
type Pop = { id: number; x: number; y: number; text: string; good: boolean };

const ROUND = 20;
const BUGS = ["🐛", "🪲", "🐞", "🦗"];
const FEATURES = ["✨", "🚀", "💎"];
const BEST_KEY = "bughunt-best";

const rank = (s: number) =>
  s >= 30 ? "Principal Debugger" : s >= 20 ? "Staff Engineer" : s >= 12 ? "On-call Hero" : s >= 5 ? "Senior Bug Wrangler" : "Intern (we all start somewhere)";

let uid = 0;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const spawn = (): Entity => {
  const kind: Kind = Math.random() < 0.18 ? "feature" : "bug";
  const pool = kind === "bug" ? BUGS : FEATURES;
  return { id: ++uid, kind, emoji: pool[Math.floor(Math.random() * pool.length)], x: rand(6, 90), y: rand(12, 86), speed: rand(1.2, 2.6) };
};

function Critter({ e, onHit }: { e: Entity; onHit: (e: Entity, x: number, y: number) => void }) {
  const [pos, setPos] = useState({ x: e.x, y: e.y });
  useEffect(() => {
    const id = setInterval(() => setPos({ x: rand(4, 92), y: rand(10, 88) }), e.speed * 1000);
    return () => clearInterval(id);
  }, [e.speed]);
  return (
    <motion.button
      type="button"
      aria-label={e.kind === "bug" ? "Squash bug" : "Feature (don't squash)"}
      initial={{ scale: 0, left: `${e.x}%`, top: `${e.y}%` }}
      animate={{ scale: 1, left: `${pos.x}%`, top: `${pos.y}%`, rotate: [0, 10, -10, 0] }}
      exit={{ scale: 0, opacity: 0, transition: { duration: 0.15 } }}
      transition={{ left: { duration: e.speed, ease: "easeInOut" }, top: { duration: e.speed, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 0.5 }, scale: { type: "spring", stiffness: 400, damping: 15 } }}
      onPointerDown={(ev) => {
        const r = (ev.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
        onHit(e, ((ev.clientX - r.left) / r.width) * 100, ((ev.clientY - r.top) / r.height) * 100);
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-crosshair select-none p-2 text-3xl drop-shadow-[0_0_12px_rgba(255,106,61,0.5)] md:text-4xl"
    >
      {e.emoji}
    </motion.button>
  );
}

export function BugHunt({ index }: { index: string }) {
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [entities, setEntities] = useState<Entity[]>([]);
  const [pops, setPops] = useState<Pop[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [time, setTime] = useState(ROUND);
  const [best, setBest] = useState(0);
  const [shake, setShake] = useState(0);
  const lastHit = useRef(0);

  useEffect(() => {
    setBest(Number(localStorage.getItem(BEST_KEY) || 0));
  }, []);

  const start = () => {
    setScore(0);
    setCombo(0);
    setTime(ROUND);
    setPops([]);
    setEntities(Array.from({ length: 6 }, spawn));
    setPhase("play");
  };

  // countdown
  useEffect(() => {
    if (phase !== "play") return;
    const id = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "play" && time <= 0) {
      setPhase("done");
      setEntities([]);
      setBest((b) => {
        const nb = Math.max(b, score);
        localStorage.setItem(BEST_KEY, String(nb));
        return nb;
      });
    }
  }, [time, phase, score]);

  // keep the arena busy: more critters as time runs out
  useEffect(() => {
    if (phase !== "play") return;
    const id = setInterval(() => setEntities((es) => (es.length < 6 + Math.floor((ROUND - time) / 4) ? [...es, spawn()] : es)), 700);
    return () => clearInterval(id);
  }, [phase, time]);

  const onHit = useCallback((e: Entity, x: number, y: number) => {
    const now = performance.now();
    if (e.kind === "bug") {
      const c = now - lastHit.current < 900 ? combo + 1 : 1;
      lastHit.current = now;
      const pts = c >= 5 ? 3 : c >= 3 ? 2 : 1;
      setCombo(c);
      setScore((s) => s + pts);
      setPops((p) => [...p, { id: ++uid, x, y, text: pts > 1 ? `+${pts} combo x${c}` : "+1 💥", good: true }]);
    } else {
      setCombo(0);
      setScore((s) => Math.max(0, s - 2));
      setShake((n) => n + 1);
      setPops((p) => [...p, { id: ++uid, x, y, text: "-2 that was a feature!", good: false }]);
    }
    setEntities((es) => [...es.filter((x) => x.id !== e.id), spawn()]);
  }, [combo]);

  const pct = (time / ROUND) * 100;

  return (
    <section id="play" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44">
      <SectionHeading index={index} kicker="Take a break" title="Production is on fire." accent="Squash the bugs. Spare the features." />

      <motion.div
        key={shake}
        animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : undefined}
        transition={{ duration: 0.35 }}
        className="relative h-[460px] select-none overflow-hidden rounded-3xl border border-white/10 bg-ink/55 backdrop-blur-xl md:h-[520px]"
      >
        {/* grid floor */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:40px_40px]" />

        {/* HUD */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-ink/60 px-5 py-3 font-mono text-xs backdrop-blur md:text-sm">
          <span>
            score <span className="text-lg font-semibold text-accent md:text-xl">{score}</span>
          </span>
          <span className="hidden text-mute sm:inline">
            combo <span className="text-paper">x{combo}</span>
          </span>
          <span className="text-mute">
            best <span className="text-paper">{best}</span>
          </span>
          <span className={time <= 5 && phase === "play" ? "animate-pulse text-red-400" : "text-mute"}>
            ⏱ {Math.max(0, time)}s
          </span>
        </div>
        <div className="absolute inset-x-0 top-[49px] z-20 h-[3px] bg-white/5">
          <motion.div className="h-full bg-gradient-to-r from-accent to-[#b49bff]" animate={{ width: `${phase === "play" ? pct : 0}%` }} transition={{ ease: "linear", duration: 1 }} />
        </div>

        {/* critters */}
        <div className="absolute inset-0 top-[52px]">
          <AnimatePresence>
            {phase === "play" && entities.map((e) => <Critter key={e.id} e={e} onHit={onHit} />)}
          </AnimatePresence>
          <AnimatePresence>
            {pops.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, y: 0, scale: 0.8 }}
                animate={{ opacity: 0, y: -50, scale: 1.2 }}
                transition={{ duration: 0.9 }}
                onAnimationComplete={() => setPops((ps) => ps.filter((x) => x.id !== p.id))}
                className={`pointer-events-none absolute -translate-x-1/2 whitespace-nowrap font-mono text-sm font-bold ${p.good ? "text-accent" : "text-red-400"}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                {p.text}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* overlays */}
        <AnimatePresence mode="wait">
          {phase !== "play" && (
            <motion.div
              key={phase}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
            >
              {phase === "idle" ? (
                <>
                  <motion.p className="text-6xl" animate={{ rotate: [0, -10, 10, 0], y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                    🐛
                  </motion.p>
                  <p className="mt-6 max-w-md text-xl font-medium md:text-2xl">Pager just went off. You have {ROUND} seconds.</p>
                  <p className="mt-2 max-w-md text-mute">Tap bugs fast for combos. Hit a ✨ feature and you lose points.</p>
                </>
              ) : (
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Incident resolved</p>
                  <p className="mt-3 text-7xl font-semibold tracking-tighter">{score}</p>
                  <p className="mt-2 text-xl text-accent">{rank(score)}</p>
                  <p className="mt-2 text-mute">{score >= best && score > 0 ? "🏆 New personal best!" : `Best: ${best}`}</p>
                  <p className="mt-6 max-w-md text-paper/70">I do this for real, minus the emoji. <a href="#contact" className="text-accent underline underline-offset-4">Hire the human →</a></p>
                </>
              )}
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={start}
                className="mt-8 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink shadow-[0_0_50px_-10px_rgba(255,106,61,0.9)]"
              >
                {phase === "idle" ? "Start the incident 🚨" : "Run it back ↻"}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
