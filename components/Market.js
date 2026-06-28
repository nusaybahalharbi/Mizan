"use client";

import { motion } from "framer-motion";
import { SectionHeader, Reveal, Counter } from "./ui/primitives";
import { MARKET } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1];
const BARS = [
  ["2025", 4.19],
  ["2026", 5.0],
  ["2028", 6.4],
  ["2031", 7.81],
];
const MAX = 8;

export default function Market() {
  return (
    <section id="market" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="Market opportunity"
          title="A large, mandated, fast-growing home market."
          intro="The story isn't only the size — it's that the demand is mandatory and recurring, in a market the whole world is now investing in."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="font-display text-4xl font-semibold text-gradient">
                  <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.value % 1 ? 1 : 0} />
                </div>
                <h3 className="mt-3 text-sm font-medium text-paper">{m.label}</h3>
                <p className="mt-1 text-xs text-muted">{m.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="glass-strong rounded-2xl p-7">
              <p className="kicker mb-6">Saudi cybersecurity market · USD billions</p>
              <div className="flex h-52 items-end gap-5 sm:gap-8">
                {BARS.map(([year, val], i) => (
                  <div key={year} className="flex flex-1 flex-col items-center gap-3">
                    <div className="flex w-full flex-1 items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(val / MAX) * 100}%` }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-emerald to-mint"
                      />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm text-paper">${val}</div>
                      <div className="text-xs text-muted">{year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-strong flex h-full flex-col justify-center rounded-2xl p-7">
              <p className="kicker mb-4">The tailwind</p>
              <p className="text-lg leading-relaxed text-paper/90">
                Compliance is now legally <span className="text-mint">mandatory and time-boxed</span>.
                Boards must fund it regardless of the budget cycle.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                And the macro is enormous: PwC estimates AI will add{" "}
                <span className="font-medium text-gold-soft">$130B to Saudi GDP by 2030</span> — over
                40% of the entire Middle East&rsquo;s AI value.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
