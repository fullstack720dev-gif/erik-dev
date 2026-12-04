"use client";
import { useEffect, useRef, useState } from "react";
import { ARENA } from "./BugHunt";

// "Stack the Services": blocks slide in, tap to drop. Whatever hangs over
// the edge gets sliced off. How tall can your architecture get?

const LAYERS = ["frontend", "api", "auth", "cache", "queue", "workers", "db", "search", "cdn", "logs", "metrics", "alerts", "gateway", "k8s", "replica", "backup"];
const HUES = [18, 28, 260, 200, 330, 160, 45, 280];
const BLOCK_H = 34;
const BEST_KEY = "stacker-best";

type Block = { x: number; w: number; label: string; hue: number };
type Chip = { x: number; y: number; w: number; vy: number; hue: number; rot: number; vr: number };

export function Stacker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"idle" | "play" | "over">("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [perfects, setPerfects] = useState(0);
  const game = useRef({
    stack: [] as Block[],
    mover: { x: 0, w: 0, dir: 1, speed: 3 } as { x: number; w: number; dir: number; speed: number },
    chips: [] as Chip[],
    cam: 0,
    flash: 0,
    W: 600,
    H: 460,
  });
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => setBest(Number(localStorage.getItem(BEST_KEY) || 0)), []);

  const reset = () => {
    const g = game.current;
    const w = Math.min(260, g.W * 0.5);
    g.stack = [{ x: (g.W - w) / 2, w, label: "your idea", hue: 18 }];
    g.mover = { x: (g.W - w) / 2 - 160, w, dir: 1, speed: 3 };
    g.chips = [];
    g.cam = 0;
    setScore(0);
    setPerfects(0);
    setPhase("play");
  };

  const drop = () => {
    const g = game.current;
    if (phaseRef.current !== "play") return;
    const top = g.stack[g.stack.length - 1];
    const m = g.mover;
    const left = Math.max(top.x, m.x);
    const right = Math.min(top.x + top.w, m.x + m.w);
    const overlap = right - left;
    const level = g.stack.length;
    const hue = HUES[level % HUES.length];
    const yTop = g.H - BLOCK_H * (level + 1);
    if (overlap <= 0) {
      g.chips.push({ x: m.x, y: yTop, w: m.w, vy: 0, hue, rot: 0, vr: (Math.random() - 0.5) * 0.1 });
      setPhase("over");
      setBest((b) => {
        const nb = Math.max(b, level - 1);
        localStorage.setItem(BEST_KEY, String(nb));
        return nb;
      });
      return;
    }
    let x = left;
    let w = overlap;
    if (Math.abs(m.x - top.x) < 5) {
      // perfect drop: snap and keep full width
      x = top.x;
      w = top.w;
      g.flash = 1;
      setPerfects((p) => p + 1);
    } else {
      const cutX = m.x < top.x ? m.x : right;
      const cutW = m.w - overlap;
      g.chips.push({ x: cutX, y: yTop, w: cutW, vy: 0, hue, rot: 0, vr: (m.x < top.x ? -1 : 1) * 0.04 });
    }
    g.stack.push({ x, w, label: LAYERS[(level - 1) % LAYERS.length], hue });
    g.mover = { x: m.dir > 0 ? -w : g.W, w, dir: m.dir > 0 ? 1 : -1, speed: Math.min(9, 3 + level * 0.28) };
    setScore(level);
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const g = game.current;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.W = r.width;
      g.H = r.height;
    };
    resize();
    window.addEventListener("resize", resize);
    if (g.stack.length === 0) {
      const w = Math.min(260, g.W * 0.5);
      g.stack = [{ x: (g.W - w) / 2, w, label: "your idea", hue: 18 }];
      g.mover = { x: 0, w, dir: 1, speed: 3 };
    }

    const block = (x: number, y: number, w: number, hue: number, label?: string, alpha = 1) => {
      const grad = ctx.createLinearGradient(x, y, x, y + BLOCK_H);
      grad.addColorStop(0, `hsla(${hue},90%,62%,${alpha})`);
      grad.addColorStop(1, `hsla(${hue},80%,45%,${alpha})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, w, BLOCK_H - 3, 6);
      ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${0.25 * alpha})`;
      ctx.fillRect(x + 4, y + 2, Math.max(0, w - 8), 2);
      if (label && w > 50) {
        ctx.fillStyle = `rgba(10,10,11,${0.8 * alpha})`;
        ctx.font = "600 12px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x + w / 2, y + BLOCK_H / 2 - 1);
      }
    };

    let raf = 0;
    const loop = () => {
      const { W, H } = g;
      ctx.clearRect(0, 0, W, H);
      // camera follows the top of the stack
      const targetCam = Math.max(0, (g.stack.length + 1) * BLOCK_H - H * 0.55);
      g.cam += (targetCam - g.cam) * 0.1;
      ctx.save();
      ctx.translate(0, g.cam);

      g.stack.forEach((b, i) => block(b.x, H - BLOCK_H * (i + 1), b.w, b.hue, b.label));

      if (phaseRef.current === "play") {
        const m = g.mover;
        m.x += m.speed * m.dir;
        if (m.x + m.w > W + 10 && m.dir > 0) m.dir = -1;
        if (m.x < -10 && m.dir < 0) m.dir = 1;
        const lvl = g.stack.length;
        block(m.x, H - BLOCK_H * (lvl + 1), m.w, HUES[lvl % HUES.length], LAYERS[(lvl - 1) % LAYERS.length]);
      }

      g.chips = g.chips.filter((c) => c.y - g.cam < H + 100);
      for (const c of g.chips) {
        c.vy += 0.5;
        c.y += c.vy;
        c.rot += c.vr;
        ctx.save();
        ctx.translate(c.x + c.w / 2, c.y + BLOCK_H / 2);
        ctx.rotate(c.rot);
        block(-c.w / 2, -BLOCK_H / 2, c.w, c.hue, undefined, 0.8);
        ctx.restore();
      }
      ctx.restore();

      if (g.flash > 0) {
        ctx.fillStyle = `rgba(255,255,255,${g.flash * 0.12})`;
        ctx.fillRect(0, 0, W, H);
        g.flash -= 0.05;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className={ARENA}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label="Stacking game. Press space or tap to drop a block."
        onPointerDown={drop}
        onKeyDown={(e) => {
          if (e.code === "Space") {
            e.preventDefault();
            drop();
          }
        }}
        className="absolute inset-0 size-full cursor-pointer outline-none"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/10 bg-ink/60 px-5 py-3 font-mono text-xs backdrop-blur md:text-sm">
        <span>
          height <span className="text-lg font-semibold text-accent md:text-xl">{score}</span>
        </span>
        <span className="text-mute">
          perfect <span className="text-paper">{perfects}</span>
        </span>
        <span className="text-mute">
          best <span className="text-paper">{best}</span>
        </span>
      </div>
      {phase !== "play" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/50 px-6 text-center backdrop-blur-sm">
          {phase === "idle" ? (
            <>
              <p className="text-5xl">🏗️</p>
              <p className="mt-5 text-xl font-medium md:text-2xl">Stack the services.</p>
              <p className="mt-2 max-w-md text-mute">Tap (or press space) to drop each layer. Anything hanging off the edge gets sliced. Land it perfectly to keep full width.</p>
            </>
          ) : (
            <>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Architecture collapsed</p>
              <p className="mt-3 text-7xl font-semibold tracking-tighter">{score}</p>
              <p className="mt-2 text-xl text-accent">
                {score >= 20 ? "Planet-scale 🌍" : score >= 12 ? "Solid platform 🏛️" : score >= 6 ? "Decent MVP 🛠️" : "Needs a rewrite 😅"}
              </p>
              <p className="mt-2 text-mute">{score >= best && score > 0 ? "🏆 New personal best!" : `Best: ${best}`}</p>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              reset();
              canvasRef.current?.focus();
            }}
            className="mt-8 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink shadow-[0_0_50px_-10px_rgba(255,106,61,0.9)] transition-transform hover:scale-105 active:scale-95"
          >
            {phase === "idle" ? "Start building 🏗️" : "Rebuild ↻"}
          </button>
        </div>
      )}
    </div>
  );
}
