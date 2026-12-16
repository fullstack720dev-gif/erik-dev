"use client";
import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useState } from "react";
import type { Photo } from "@/content/site";

// A soft, full-screen photo layer that sits between the animated shader and
// the page content. Whichever career chapter is near the middle of the
// screen sets the photo; it crossfades in with a slow drift.

type Ctx = { setActive: (i: number | null) => void };
const BackdropCtx = createContext<Ctx>({ setActive: () => {} });
export const useBackdrop = () => useContext(BackdropCtx);

function Layer({ photo }: { photo: Photo }) {
  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  if (idx >= photo.srcs.length) return null;
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: loaded ? 1 : 0, scale: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ opacity: { duration: 1.4, ease: "easeInOut" }, scale: { duration: 9, ease: "linear" } }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.srcs[idx]}
        alt=""
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setIdx((n) => n + 1)}
        className="size-full object-cover opacity-[0.22] mix-blend-luminosity [filter:grayscale(40%)_contrast(0.9)_blur(1.5px)]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" />
      <span className="absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
        {photo.caption}
      </span>
    </motion.div>
  );
}

export function BackdropProvider({ photos, children }: { photos: (Photo | undefined)[]; children: React.ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  const photo = active !== null ? photos[active] : undefined;

  return (
    <BackdropCtx.Provider value={{ setActive }}>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-[5] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
      >
        <AnimatePresence>{photo && <Layer key={active} photo={photo} />}</AnimatePresence>
      </div>
      {children}
    </BackdropCtx.Provider>
  );
}
