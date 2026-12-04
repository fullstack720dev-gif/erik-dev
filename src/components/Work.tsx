"use client";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { work, type Work as WorkItem } from "@/content/site";
import { Reveal, SectionHeading } from "./Reveal";

function Card({ item, i }: { item: WorkItem; i: number }) {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(255,106,61,0.12), transparent 70%)`;
  const Tag = item.href ? "a" : "div";

  return (
    <Reveal delay={i * 0.08}>
      <Tag
        {...(item.href ? { href: item.href, target: "_blank", rel: "noreferrer" } : {})}
        onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink/55 backdrop-blur-xl p-8 transition-colors duration-500 hover:border-paper/20 md:p-10"
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spotlight }} />
        <div className="relative flex items-start justify-between font-mono text-xs text-mute">
          <span>{String(i + 1).padStart(2, "0")}</span>
          <span>{item.year}</span>
        </div>
        <h3 className="relative mt-16 text-3xl font-medium tracking-tight md:text-4xl">
          {item.title}
          {item.href && (
            <span className="ml-2 inline-block text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          )}
        </h3>
        <p className="relative mt-4 max-w-md leading-relaxed text-mute">{item.summary}</p>
        <ul className="relative mt-auto flex flex-wrap gap-2 pt-10">
          {item.tags.map((t, k) => (
            <li key={k} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-mute">
              {t}
            </li>
          ))}
        </ul>
      </Tag>
    </Reveal>
  );
}

export function Work({ index }: { index: string }) {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44">
      <SectionHeading index={index} kicker="Selected work" title="Things I've built and shipped." accent="Some of it you've probably used." />
      <div className="grid gap-5 md:grid-cols-2">
        {work.map((item, i) => (
          <div key={i} className={i === 0 ? "md:col-span-2" : ""}>
            <Card item={item} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
