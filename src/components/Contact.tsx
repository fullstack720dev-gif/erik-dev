"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { journey, site } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

function CopyRow({ label, value, href, icon }: { label: string; value: string; href: string; icon: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/55 p-4 pr-3 backdrop-blur-xl transition-colors hover:border-white/25 md:p-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-lg">{icon}</span>
      <a href={href} className="min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{label}</p>
        <p className="truncate text-lg font-medium text-paper transition-colors group-hover:text-accent md:text-xl">{value}</p>
      </a>
      <button
        type="button"
        aria-label={`Copy ${label.toLowerCase()}`}
        onClick={async () => {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="relative h-9 w-20 overflow-hidden rounded-full border border-white/10 text-xs text-mute transition-colors hover:text-paper"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={String(copied)}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {copied ? "Copied ✓" : "Copy"}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

export function Contact({ index }: { index: string }) {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="relative scroll-mt-16 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-12 md:pt-44">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-mute">
            <span className="text-accent">{index}</span> / Contact
          </p>
          <h2 className="text-[clamp(2.8rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            Got a hard
            <br />
            problem? <span className="shine">Let&apos;s talk.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-paper/70">
            Hiring, building something ambitious, or just want to swap on-call war stories. My inbox is open and I reply fast.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid gap-4 md:grid-cols-2">
          <CopyRow label="Email" value={site.email} href={`mailto:${site.email}`} icon="✉️" />
          <CopyRow label="Phone" value={site.phone} href={site.phoneHref} icon="📞" />
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={`mailto:${site.email}?subject=Hey%20Brandon`}
              className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-base font-medium text-ink shadow-[0_0_60px_-10px_rgba(255,106,61,0.8)]"
            >
              Start a conversation
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Magnetic>
          <span className="font-mono text-sm text-mute">📍 {site.location} · open to remote</span>
        </Reveal>

        <Reveal delay={0.25} className="mt-10">
          <ContactForm />
        </Reveal>

        <p className="mt-32 text-[11px] leading-relaxed text-mute/70">
          Background photos:{" "}
          {journey
            .filter((j) => j.photo)
            .map((j, i, arr) => (
              <span key={j.org}>
                <a href={j.photo!.page} target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-paper">
                  {j.photo!.caption}
                </a>{" "}
                ({j.photo!.credit}){i < arr.length - 1 ? " · " : ""}
              </span>
            ))}
          . Used for illustration; no endorsement implied.
        </p>
        <div className="mt-6 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. Built with too much coffee.
          </p>
          <ul className="flex gap-6">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="transition-colors hover:text-paper">
                Back to top ↑
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
