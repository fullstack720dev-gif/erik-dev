"use client";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Magnetic } from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="relative block h-[1.1em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease }}
          className="shine absolute inset-x-0 block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // 3D tilt on the portrait
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 14 });
  const sry = useSpring(ry, { stiffness: 120, damping: 14 });

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.4fr_1fr]"
      >
        <motion.div style={{ y: textY }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-paper/80 backdrop-blur">
              <motion.span
                className="inline-block origin-[70%_70%]"
                animate={{ rotate: [0, 18, -8, 18, 0] }}
                transition={{ duration: 1.6, delay: 1, repeat: Infinity, repeatDelay: 3 }}
              >
                👋
              </motion.span>
              {site.greeting}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.currently}
            </span>
          </motion.div>

          <h1 className="text-[clamp(2.7rem,6.6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            {site.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <motion.span className="block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <Rotator words={site.rotating} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-paper/70 md:text-xl"
          >
            {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Magnetic>
              <a
                href="#journey"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink shadow-[0_0_40px_-8px_rgba(255,106,61,0.7)]"
              >
                See the journey
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm text-paper backdrop-blur transition-colors hover:border-white/40"
              >
                Say hi
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-sm [perspective:1000px]"
        >
          <motion.div
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
              rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
            }}
            onPointerLeave={() => {
              rx.set(0);
              ry.set(0);
            }}
            style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
            className="relative"
          >
            <div className="absolute -inset-[2px] overflow-hidden rounded-[2rem]">
              <div className="absolute inset-[-50%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#ff6a3d_60deg,transparent_120deg,#7b61ff_200deg,transparent_260deg)]" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-2">
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${site.photo}?v=2`} alt={`Portrait of ${site.name}`} className="size-full object-cover object-[50%_30%]" />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <span className="text-7xl font-semibold tracking-tighter text-white/15">{site.initials}</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{site.name}</p>
                  <p className="text-sm text-paper/70">{site.role}</p>
                </div>
                <p className="font-mono text-xs text-paper/60">📍 {site.location}</p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-10 top-10 hidden rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 shadow-2xl backdrop-blur-xl md:block"
            >
              <p className="text-2xl font-semibold tracking-tight">9+ yrs</p>
              <p className="font-mono text-[11px] text-mute">in production</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute -right-8 top-1/2 hidden rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 shadow-2xl backdrop-blur-xl md:block"
            >
              <p className="font-mono text-[11px] text-mute">status</p>
              <p className="flex items-center gap-2 text-sm font-medium">
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> all systems go
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#stats"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <motion.span
            className="block h-2 w-1 rounded-full bg-paper"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}
