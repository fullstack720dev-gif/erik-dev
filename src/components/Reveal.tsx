"use client";
import { motion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ index, kicker, title, accent }: { index: string; kicker: string; title: string; accent?: string }) {
  return (
    <Reveal className="mb-16 md:mb-20">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-mute">
        <span className="text-accent">{index}</span> / {kicker}
      </p>
      <h2 className="max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
        {title}
        {accent && <span className="block text-mute">{accent}</span>}
      </h2>
    </Reveal>
  );
}
