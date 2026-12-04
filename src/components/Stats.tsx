"use client";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { SectionHeading } from "./Reveal";

function Counter({ value, from, suffix }: { value: number; from: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const n = useMotionValue(from);
  const text = useTransform(n, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const c = animate(n, value, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView, n, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{text}</motion.span>
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="mx-auto max-w-6xl scroll-mt-16 px-6 pt-32 md:pt-44">
      <SectionHeading index="01" kicker="By the numbers" title="Nearly a decade of keeping the lights on." accent="(and making them brighter)" />
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, rotateX: -20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink/50 p-7 backdrop-blur-xl"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-6xl font-semibold tracking-[-0.06em] md:text-7xl">
              <Counter value={s.value} from={s.from} suffix={s.suffix} />
            </dd>
            <p className="mt-5 font-medium text-paper">{s.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">{s.sub}</p>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
