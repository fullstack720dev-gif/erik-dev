"use client";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cursor-following glow
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,106,61,0.14), transparent 60%)`;

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative flex min-h-svh items-center overflow-hidden pt-16"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.35fr_1fr]"
      >
        <motion.div style={{ y: textY }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/80 px-3 py-1 font-mono text-xs text-mute"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {site.currently}
          </motion.div>

          <h1 className="text-[clamp(2.5rem,6vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            {site.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "text-accent" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-mute"
          >
            <span className="text-paper">{site.name}</span> — {site.role}, {site.location}. {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              My journey
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line px-5 py-3 text-sm text-paper transition-colors hover:border-paper/40"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-b from-accent/50 via-line to-transparent" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-2">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                className="size-full object-cover object-[50%_30%] grayscale-[35%] transition duration-700 hover:grayscale-0"
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#26262c,#0f0f12)]">
                <span className="text-7xl font-semibold tracking-tighter text-white/15">{site.initials}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#journey"
        aria-label="Scroll to journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 hidden md:block -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-mute"
      >
        <motion.span
          className="block"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
