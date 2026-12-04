"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Contact({ index = "03" }: { index?: string }) {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-12 md:pt-44">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-mute">
            <span className="text-accent">{index}</span> / Contact
          </p>
          <h2 className="text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
            Let&apos;s build
            <br />
            <span className="text-accent">something good.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-4 text-base font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {site.email}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(site.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full border border-line px-6 text-sm text-mute transition-colors hover:text-paper"
          >
            <motion.span key={String(copied)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {copied ? "Copied ✓" : "Copy email"}
            </motion.span>
          </button>
        </Reveal>

        <div className="mt-32 flex flex-col gap-6 border-t border-line pt-8 text-sm text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <ul className="flex gap-6">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
