"use client";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { journey, type JourneyStep, type Logo } from "@/content/site";
import { SectionHeading } from "./Reveal";
import { useBackdrop } from "./ChapterBackdrop";

function LogoTile({ logo, org }: { logo: Logo; org: string }) {
  const [failed, setFailed] = useState(false);
  const showImg = logo.src && !failed;
  return (
    <motion.div
      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
      transition={{ duration: 0.5 }}
      className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 md:size-20"
      style={{
        background: showImg ? "#ffffff" : `linear-gradient(135deg, ${logo.color}33, #0a0a0b 70%)`,
        boxShadow: `0 0 40px -10px ${logo.color}`,
      }}
      title={org}
    >
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo.src}
          alt={`${org} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-10 object-contain md:size-12"
        />
      ) : (
        <span className="px-1 text-center text-[13px] font-bold tracking-tight md:text-sm" style={{ color: logo.color }}>
          {logo.mark}
        </span>
      )}
    </motion.div>
  );
}

function Chapter({ step, i }: { step: JourneyStep; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { setActive } = useBackdrop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const bigY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const isNow = /now/i.test(step.period);

  return (
    <motion.li
      ref={ref}
      viewport={{ margin: "-45% 0px -45% 0px" }}
      onViewportEnter={() => setActive(i)}
      className="relative grid gap-6 pb-28 pl-12 last:pb-10 md:grid-cols-[14rem_1fr] md:gap-12 md:pl-0">
      {/* dot */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="absolute left-[11px] top-3 z-10 size-[18px] rounded-full border-4 border-ink md:left-[calc(14rem+1.5rem-9px)]"
        style={{ background: step.logo.color, boxShadow: `0 0 24px ${step.logo.color}` }}
      />

      {/* left: period */}
      <div className="relative md:text-right">
        <motion.p style={{ y: bigY }} aria-hidden className="pointer-events-none absolute -top-10 right-0 hidden select-none text-[7rem] font-bold leading-none tracking-tighter text-white/[0.04] md:block">
          {String(i + 1).padStart(2, "0")}
        </motion.p>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Chapter {String(i + 1).padStart(2, "0")}</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{step.period}</p>
        {isNow && (
          <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> current
          </span>
        )}
      </div>

      {/* right: card */}
      <motion.div
        style={{ y }}
        initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="group relative md:ml-12"
      >
        <div
          className="pointer-events-none absolute -inset-8 rounded-[3rem] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 30% 30%, ${step.logo.color}30, transparent 70%)` }}
        />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink/55 p-7 backdrop-blur-xl transition-colors duration-500 group-hover:border-white/25 md:p-9">
          <div className="flex items-start gap-5">
            <LogoTile logo={step.logo} org={step.org} />
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{step.chapter}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{step.org}</h3>
              <p className="mt-1 text-paper/70">
                {step.title} <span className="text-mute">· {step.place}</span>
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-paper/80">{step.story}</p>
          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Levelled up in</p>
            <ul className="flex flex-wrap gap-2">
              {step.learned.map((l, k) => (
                <motion.li
                  key={k}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + k * 0.08 }}
                  className="rounded-full border px-3 py-1 text-sm"
                  style={{ borderColor: `${step.logo.color}55`, color: step.logo.color, background: `${step.logo.color}12` }}
                >
                  {l}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { setActive } = useBackdrop();
  const sectionRef = useRef<HTMLElement>(null);
  const inBand = useInView(sectionRef, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (!inBand) setActive(null);
  }, [inBand, setActive]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const cometTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <motion.section
      id="journey"
      ref={sectionRef}
      className="relative mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44"
    >
      <SectionHeading
        index="02"
        kicker="Career journey"
        title="From a summer internship to leading production systems."
        accent="Here's how it went."
      />

      <ol ref={ref} className="relative">
        {/* track */}
        <div aria-hidden className="absolute bottom-0 left-[19px] top-3 w-px bg-white/10 md:left-[calc(14rem+1.5rem)]" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute bottom-0 left-[19px] top-3 w-px origin-top bg-gradient-to-b from-[#c41230] via-[#049fd9] via-60% to-accent md:left-[calc(14rem+1.5rem)]"
        />
        <motion.div
          aria-hidden
          style={{ top: cometTop }}
          className="absolute left-[19px] z-20 -ml-[5px] mt-3 size-[11px] rounded-full bg-white shadow-[0_0_20px_6px_rgba(255,106,61,0.8)] md:left-[calc(14rem+1.5rem)]"
        />

        {journey.map((step, i) => (
          <Chapter key={i} step={step} i={i} />
        ))}

        <li className="relative pl-12 md:grid md:grid-cols-[14rem_1fr] md:gap-12 md:pl-0">
          <span className="absolute left-[7px] top-1 z-10 flex size-[26px] items-center justify-center rounded-full border border-accent/60 bg-ink text-xs text-accent md:left-[calc(14rem+1.5rem-13px)]">
            →
          </span>
          <div className="md:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Next chapter</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">20??</p>
          </div>
          <div className="mt-4 md:mt-0 md:ml-12">
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">
              Could be your team. <a href="#contact" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Let&apos;s talk →</a>
            </p>
          </div>
        </li>
      </ol>
    </motion.section>
  );
}
