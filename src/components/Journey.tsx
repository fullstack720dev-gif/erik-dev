"use client";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { journey } from "@/content/site";
import { SectionHeading } from "./Reveal";

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="journey" className="relative mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44">
      <SectionHeading index="01" kicker="Career journey" title="Where I've been, and how I got here." />

      <ol ref={ref} className="relative ml-2 md:ml-[11.5rem]">
        <div aria-hidden className="absolute left-0 top-2 bottom-2 w-px bg-line" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent to-accent/30"
        />

        {journey.map((step, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative pb-14 pl-10 last:pb-0"
          >
            <span className="absolute -left-[5px] top-2 size-[11px] rounded-full border-2 border-ink bg-mute transition-colors duration-300 group-hover:bg-accent" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute md:absolute md:-left-[11.5rem] md:top-1.5 md:w-36 md:text-right">
              {step.period}
            </p>
            <h3 className="mt-2 text-2xl font-medium tracking-tight md:mt-0 md:text-3xl">
              {step.title}
              <span className="text-mute"> · </span>
              <span className="text-paper/80 transition-colors group-hover:text-accent">{step.org}</span>
            </h3>
            <p className="mt-2 text-sm text-mute">{step.place}</p>
            {step.note && <p className="mt-3 max-w-xl text-mute">{step.note}</p>}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
