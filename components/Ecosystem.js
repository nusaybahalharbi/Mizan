"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader, Reveal } from "./ui/primitives";
import { PRODUCTS } from "@/lib/content";
import { MOCKS } from "./mocks";
import { ShieldCheck, Activity, TrendingUp, Languages, ArrowRight, Check } from "lucide-react";

const ICONS = { grc: ShieldCheck, soc: Activity, marketing: TrendingUp, hajj: Languages };

const TONES = {
  live: "text-mint border-mint/40 bg-mint/10",
  next: "text-paper/70 border-line bg-surface/60",
  dev: "text-gold-soft border-gold/30 bg-gold/10",
  flagship: "text-gold-soft border-gold/40 bg-gold/10",
};

const EASE = [0.22, 1, 0.36, 1];

export default function Ecosystem() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];
  const Mock = MOCKS[product.mock];

  return (
    <section id="products" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="Product ecosystem"
          title="One platform underneath. Many regulated problems on top."
          intro="GRC Expert is the front door. The same engine — Saudi regulatory knowledge, Arabic reasoning, workflow execution, evidence generation — powers a family of products for the same buyers. Click any product to explore it."
        />

        {/* selector cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => {
            const Icon = ICONS[p.key];
            const isActive = i === active;
            return (
              <button
                key={p.key}
                onClick={() => setActive(i)}
                className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-mint/50 bg-surface/70 shadow-glow"
                    : "border-line/60 bg-surface/30 hover:-translate-y-1 hover:border-mint/30"
                }`}
              >
                {isActive && (
                  <span className="pointer-events-none absolute inset-0 -z-0 opacity-60">
                    <span className="absolute inset-y-0 left-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-mint/10 to-transparent" />
                  </span>
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className={`grid h-10 w-10 place-items-center rounded-xl ${isActive ? "bg-mint/15 text-mint" : "bg-ink/60 text-muted group-hover:text-mint"}`}>
                      <Icon size={18} />
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${TONES[p.statusTone]}`}>
                      {p.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-paper">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{p.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* detail panel */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-line/60 bg-gradient-to-b from-surface/40 to-ink/40 p-6 backdrop-blur sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid gap-10 lg:grid-cols-2 lg:items-center"
            >
              <div>
                <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-medium ${TONES[product.statusTone]}`}>
                  {product.status}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper">{product.name}</h3>
                <p className="mt-1 text-lg text-gold-soft">{product.tagline}</p>
                <p className="mt-5 text-base leading-relaxed text-muted">{product.summary}</p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {product.points.map(([verb, desc]) => (
                    <div key={verb} className="rounded-xl border border-line/50 bg-ink/40 p-4">
                      <div className="flex items-center gap-2 font-display text-sm font-semibold text-mint">
                        <Check size={14} /> {verb}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {product.chips.map((c) => (
                    <span key={c} className="rounded-full border border-line/60 bg-surface/50 px-3 py-1 font-mono text-[11px] text-paper/70">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-6 -z-10 rounded-3xl bg-mint/5 blur-2xl" />
                <Mock />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal>
          <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-line/50 bg-surface/30 px-5 py-4 text-center text-sm text-muted">
            <span className="font-medium text-paper">The Mizan Platform</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              Arabic + English regulatory knowledge · agentic execution · evidence &amp; audit trail · sovereign-cloud deployment
            </span>
            <ArrowRight size={14} className="text-mint" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
