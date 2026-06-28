"use client";

import { Reveal } from "./ui/primitives";
import { FOUNDER } from "@/lib/content";
import Logomark from "./Logomark";
import { Quote, Sparkles } from "lucide-react";

export default function Founder() {
  return (
    <section id="founder" className="relative py-28 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <div className="relative">
              <div className="glass-strong relative overflow-hidden rounded-3xl p-8 shadow-card">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-mint/10 blur-3xl" />
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl border border-gold/40 bg-surface">
                    <Logomark size={32} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-kicker text-gold">{FOUNDER.role}</p>
                    <h3 className="font-display text-2xl font-semibold text-paper">{FOUNDER.name}</h3>
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {FOUNDER.edge.map((e) => (
                    <div key={e} className="flex items-start gap-3 text-sm text-paper/85">
                      <Sparkles size={15} className="mt-0.5 shrink-0 text-mint" />
                      {e}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="kicker mb-5">Founder</p>
            </Reveal>
            <Reveal delay={0.05}>
              <Quote className="mb-4 text-mint/40" size={32} />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-2xl font-medium leading-snug tracking-tight text-paper sm:text-3xl">
                Rare founder-market fit: an operator who lives this work, and a
                builder who already shipped the product.
              </h2>
            </Reveal>
            <div className="mt-7 space-y-4">
              {FOUNDER.bio.map((b, i) => (
                <Reveal key={i} delay={0.1 + i * 0.06}>
                  <p className="text-base leading-relaxed text-muted">{b}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
