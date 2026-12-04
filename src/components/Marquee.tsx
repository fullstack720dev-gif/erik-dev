"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/content/site";

export function Marquee() {
  const { scrollYProgress } = useScroll();
  const skew = useTransform(scrollYProgress, [0, 1], [-2, 2]);
  const items = [...site.principles, ...site.principles];

  return (
    <motion.div style={{ rotate: skew }} className="relative z-10 -mx-4 overflow-hidden border-y border-white/10 bg-ink/60 py-6 backdrop-blur-xl">
      <motion.ul
        className="flex w-max gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {items.map((p, i) => (
          <li key={i} className="flex items-center gap-12 text-2xl font-medium tracking-tight text-paper/90 md:text-4xl">
            {p}
            <span className="text-accent">✦</span>
          </li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
