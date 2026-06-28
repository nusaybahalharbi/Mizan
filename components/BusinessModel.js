"use client";

import { SectionHeader, Reveal, Counter } from "./ui/primitives";
import { TIERS, ECONOMICS } from "@/lib/content";
import { Check } from "lucide-react";

export default function BusinessModel() {
  return (
    <section id="model" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="Business model"
          title="Recurring software, with high-value expansion built in."
          intro="Land with one framework. Grow to all of them. Then upsell SOC AI to the same buyer. That motion is where durable, compounding revenue comes from."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ${
                  t.featured
                    ? "border border-gold/40 bg-gradient-to-b from-surface/80 to-ink/60 shadow-card hover:-translate-y-1.5"
                    : "glass hover:-translate-y-1.5 hover:border-mint/30"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                    Core revenue
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-paper">{t.name}</h3>
                <p className="mt-1 text-sm text-muted">{t.audience}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className={`font-display text-2xl font-semibold ${t.featured ? "text-gold-soft" : "text-mint"}`}>
                    {t.price}
                  </span>
                  <span className="text-sm text-muted">{t.unit}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-paper/85">
                      <Check size={15} className={t.featured ? "text-gold" : "text-mint"} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line/60 bg-line/40 sm:grid-cols-3">
            {ECONOMICS.map((e) => (
              <div key={e.label} className="bg-ink/70 p-7 text-center backdrop-blur">
                <div className="font-display text-3xl font-semibold text-mint">{e.stat}</div>
                <p className="mt-2 text-sm text-muted">{e.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
