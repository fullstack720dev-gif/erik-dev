"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Burst = { id: number; x: number; y: number };
const COLORS = ["#ff6a3d", "#ffc29e", "#b49bff", "#ffffff"];
let n = 0;

// Little particle burst wherever you click. Pure fun.
export function ClickSparks() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (e: PointerEvent) => {
      const b = { id: ++n, x: e.clientX, y: e.clientY };
      setBursts((bs) => [...bs.slice(-6), b]);
      setTimeout(() => setBursts((bs) => bs.filter((x) => x.id !== b.id)), 700);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
      <AnimatePresence>
        {bursts.map((b) =>
          Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const d = 30 + (i % 3) * 14;
            return (
              <motion.span
                key={`${b.id}-${i}`}
                initial={{ x: b.x, y: b.y, scale: 1, opacity: 1 }}
                animate={{ x: b.x + Math.cos(a) * d, y: b.y + Math.sin(a) * d, scale: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full"
                style={{ background: COLORS[i % COLORS.length] }}
              />
            );
          })
        )}
      </AnimatePresence>
    </div>
  );
}
