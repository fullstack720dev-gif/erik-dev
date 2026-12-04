"use client";
import { motion } from "motion/react";
import { awards, certifications, type Credential } from "@/content/site";
import { SectionHeading } from "./Reveal";

function List({ title, icon, items }: { title: string; icon: string; items: Credential[] }) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-3xl border border-white/10 bg-ink/55 p-7 backdrop-blur-xl md:p-9">
      <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
        <span className="text-lg">{icon}</span> {title}
      </p>
      <ul className="divide-y divide-white/10">
        {items.map((c, i) => {
          const Inner = (
            <>
              <div>
                <p className="font-medium text-paper transition-colors group-hover:text-accent">{c.title}</p>
                <p className="text-sm text-mute">{c.issuer}</p>
              </div>
              <span className="font-mono text-xs text-mute">{c.year}</span>
            </>
          );
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  {Inner}
                </a>
              ) : (
                <div className="group flex items-center justify-between gap-4 py-4">{Inner}</div>
              )}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export function Recognition({ index }: { index: string }) {
  return (
    <section id="recognition" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44">
      <SectionHeading index={index} kicker="Recognition" title="Paper trail." accent="Certs and the occasional trophy." />
      <div className="grid gap-5 md:grid-cols-2">
        <List title="Certifications" icon="🎓" items={certifications} />
        <List title="Awards" icon="🏆" items={awards} />
      </div>
    </section>
  );
}
