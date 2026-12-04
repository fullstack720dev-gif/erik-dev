"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BugHunt } from "./BugHunt";
import { PingTest } from "./PingTest";
import { SectionHeading } from "./Reveal";
import { Stacker } from "./Stacker";

const GAMES = [
  { key: "bugs", label: "Bug Hunt", icon: "🐛", blurb: "Squash bugs, spare features" },
  { key: "stack", label: "Stack the Services", icon: "🏗️", blurb: "Build the tallest architecture" },
  { key: "ping", label: "Ping Test", icon: "📟", blurb: "Test your on-call reflexes" },
] as const;

type Key = (typeof GAMES)[number]["key"];

export function Arcade({ index }: { index: string }) {
  const [game, setGame] = useState<Key>("bugs");

  return (
    <section id="play" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-32 md:py-44">
      <SectionHeading index={index} kicker="The arcade" title="Okay, break time." accent="Three tiny games, all about the job." />

      <div role="tablist" aria-label="Games" className="mb-5 grid gap-3 sm:grid-cols-3">
        {GAMES.map((g) => {
          const active = g.key === game;
          return (
            <button
              key={g.key}
              role="tab"
              aria-selected={active}
              onClick={() => setGame(g.key)}
              className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors ${
                active ? "border-accent/50 text-paper" : "border-white/10 text-mute hover:border-white/25 hover:text-paper"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="arcade-tab"
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-accent/20 to-[#b49bff]/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <motion.span className="text-2xl" animate={active ? { rotate: [0, -12, 12, 0] } : { rotate: 0 }} transition={{ duration: 0.5 }}>
                {g.icon}
              </motion.span>
              <span>
                <span className="block font-medium">{g.label}</span>
                <span className="block text-xs text-mute">{g.blurb}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={game}
          role="tabpanel"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {game === "bugs" && <BugHunt />}
          {game === "stack" && <Stacker />}
          {game === "ping" && <PingTest />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
