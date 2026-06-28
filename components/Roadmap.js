"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader, Reveal } from "./ui/primitives";
import { ROADMAP } from "@/lib/content";
import { ArrowRight, Circle } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function Roadmap() {
  const [active, setActive] = useState(0);
  const phase = ROADMAP[active];
  const accent = phase.tone === "gold" ? "#C9A86A" : "#2DBE93";

  return (
    <section id="roadmap" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="Product roadmap"
          title="Land in compliance. Expand into the security &amp; government stack."
          intro="Each step reuses the trust and the platform built in the last one. Tap a phase to see what we ship — and what it unlocks."
        />

        {/* timeline rail */}
        <div className="mt-14">
          <div className="relative">
            <div className="absolute left-0 right-0 top-[14px] hidden h-px bg-line/70 sm:block" />
            <div className="grid gap-4 sm:grid-cols-4">
              {ROADMAP.map((p, i) => {
                const isActive = i === active;
                const dot = p.tone === "gold" ? "#C9A86A" : "#2DBE93";
                return (
                  <button key={p.period} onClick={() => setActive(i)} className="group relative text-left">
                    <div className="mb-4 flex items-center gap-3 sm:block">
                      <span
                        className="relative z-10 grid h-7 w-7 place-items-center rounded-full border-2 bg-ink transition-all duration-300"
                        style={{ borderColor: isActive ? dot : "#1E3A32" }}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full transition-all duration-300"
                          style={{ background: isActive ? dot : "#1E3A32" }}
                        />
                        {isActive && (
                          <motion.span
                            layoutId="rm-glow"
                            className="absolute inset-0 rounded-full"
                            style={{ boxShadow: `0 0 22px ${dot}` }}
                          />
                        )}
                      </span>
                    </div>
                    <div
                      className={`rounded-xl border p-4 transition-all duration-300 ${
                        isActive ? "border-mint/40 bg-surface/60" : "border-line/50 bg-surface/20 group-hover:border-mint/25"
                      }`}
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider" style={{ color: isActive ? dot : "#8FA8A0" }}>
                        {p.period}
                      </div>
                      <div className={`mt-1 font-display text-base font-semibold ${isActive ? "text-paper" : "text-paper/70"}`}>
                        {p.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* detail */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-line/60 bg-gradient-to-b from-surface/40 to-ink/40 p-7 backdrop-blur sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase.period}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center"
              >
                <div>
                  <div className="font-mono text-xs uppercase tracking-kicker" style={{ color: accent }}>
                    {phase.period}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-paper sm:text-3xl">{phase.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">{phase.body}</p>
                </div>
                <div className="space-y-3">
                  <p className="kicker">Milestones</p>
                  {phase.milestones.map((m, i) => (
                    <motion.div
                      key={m}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="flex items-center gap-3 rounded-xl border border-line/50 bg-ink/40 px-4 py-3 text-sm text-paper/90"
                    >
                      <Circle size={8} fill={accent} stroke="none" />
                      {m}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
