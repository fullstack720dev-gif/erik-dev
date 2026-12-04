"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-paper placeholder:text-mute/70 outline-none transition-colors focus:border-accent/60 focus:bg-ink/80";

// Submits to Netlify Forms. The matching static form in /public/__forms.html
// lets Netlify detect the fields at deploy time.
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink/55 p-6 backdrop-blur-xl md:p-8">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[340px] flex-col items-center justify-center text-center"
          >
            <motion.p className="text-6xl" initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
              🚀
            </motion.p>
            <p className="mt-5 text-2xl font-semibold">Message deployed.</p>
            <p className="mt-2 text-mute">Thanks for reaching out. I&apos;ll get back to you soon.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-accent underline underline-offset-4">
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Send a message</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-mute">
                Name
                <input name="name" required autoComplete="name" placeholder="Jane Recruiter" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm text-mute">
                Email
                <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm text-mute">
              Company <span className="sr-only">(optional)</span>
              <input name="company" autoComplete="organization" placeholder="Optional" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm text-mute">
              Message
              <textarea name="message" required rows={5} placeholder="Tell me about the role or the problem you're solving…" className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink shadow-[0_0_40px_-8px_rgba(255,106,61,0.8)] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message →"}
              </motion.button>
              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  Couldn&apos;t send that. Please email me directly instead.
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
