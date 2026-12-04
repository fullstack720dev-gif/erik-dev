"use client";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { site } from "@/content/site";

const allLinks = [
  { href: "#journey", label: "Journey", key: "journey" },
  { href: "#work", label: "Work", key: "work" },
  { href: "#recognition", label: "Recognition", key: "recognition" },
  { href: "#play", label: "Arcade", key: "play" },
  { href: "#contact", label: "Contact", key: "contact" },
];

export function Nav({ hide = [] }: { hide?: string[] }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-line/70 bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm tracking-tight text-paper">
          {site.initials}
          <span className="text-accent">.</span>
        </a>
        <ul className="flex items-center gap-1 text-sm">
          {allLinks.filter((l) => !hide.includes(l.key)).map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-mute transition-colors hover:bg-white/5 hover:text-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
