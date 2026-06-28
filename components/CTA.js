"use client";

import { motion } from "framer-motion";
import { Reveal } from "./ui/primitives";
import { ArrowRight, Mail, FileText } from "lucide-react";

const USE = [
  ["50%", "Product & engineering"],
  ["20%", "GTM & design partners"],
  ["15%", "Security & certifications"],
  ["15%", "Operations & runway"],
];

export default function CTA() {
  return (
    <section id="invest" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-mint/20 bg-gradient-to-br from-surface/70 via-ink/70 to-ink p-9 shadow-card sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-mint/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <Reveal>
                <p className="kicker mb-5">The ask</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl">
                  Raising <span className="text-gradient">$1.5M</span> pre-seed.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
                  Eighteen months of runway to turn a working prototype into a
                  deployed, revenue-generating platform inside Saudi banks and
                  fintechs — and the proof points a seed round needs.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="mailto:hello@mizan.ai" className="btn-primary group">
                    <Mail size={17} />
                    Talk to the founder
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a href="https://grc-expert.vercel.app" target="_blank" rel="noreferrer" className="btn-ghost">
                    <FileText size={16} className="text-gold" />
                    See the live prototype
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-line/60 bg-ink/50 p-7 backdrop-blur">
                <p className="kicker mb-5">Use of funds</p>
                <div className="space-y-4">
                  {USE.map(([pct, label], i) => (
                    <div key={label}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-paper/85">{label}</span>
                        <span className="font-mono text-mint">{pct}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-line/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: pct }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-emerald to-mint"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-line/60 pt-5 text-sm leading-relaxed text-paper/70">
                  Pre-seed now → seed in 2027 → Series A in 2029 for GCC &amp; government scale.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
