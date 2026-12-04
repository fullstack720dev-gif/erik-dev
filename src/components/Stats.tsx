"use client";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const n = useMotionValue(0);
  const text = useTransform(n, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const c = animate(n, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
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
    <section className="mx-auto max-w-6xl px-6 pt-32 md:pt-40">
      <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
        {site.stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ink p-8 md:p-10"
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-6xl font-semibold tracking-[-0.05em] md:text-7xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-mute">{s.label}</p>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
