"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

function Word({ children, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: "40%" }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className="inline-block"
    >
      {children}&nbsp;
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pt-28">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-line/70 bg-surface/40 px-4 py-1.5 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-mint" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-kicker text-muted">
            Enterprise AI · Riyadh · Vision 2030
          </span>
        </motion.div>

        <h1 className="max-w-5xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-paper sm:text-6xl md:text-[4.4rem]">
          <span className="block">
            <Word delay={0.15}>Decision-grade</Word>
            <Word delay={0.23}>AI</Word>
            <Word delay={0.31}>for</Word>
            <Word delay={0.39}>the</Word>
          </span>
          <motion.span
            initial={{ opacity: 0, y: "40%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="block text-gradient"
          >
            Kingdom&rsquo;s regulated economy.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
        >
          Mizan turns regulation, risk, and security operations into automated,
          audit-ready work — for banks, regulators, and government. We don&rsquo;t
          build chatbots. We build AI that does the work and proves it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a href="#products" className="btn-primary group">
            Explore the platform
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#invest" className="btn-ghost group">
            <Sparkles size={16} className="text-gold" />
            Investor brief
          </a>
        </motion.div>

        {/* thesis strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
          className="mt-16 grid max-w-4xl gap-px overflow-hidden rounded-2xl border border-line/60 bg-line/40 sm:grid-cols-3"
        >
          {[
            ["90–95%", "of enterprise AI pilots fail — they never reach operations. We are the last mile."],
            ["Mandatory", "compliance demand. SAMA, NCA, and PDPL make the budget non-discretionary."],
            ["Live", "GRC Expert prototype, built by a practicing Saudi GRC specialist."],
          ].map(([big, small]) => (
            <div key={big} className="bg-ink/70 p-5 backdrop-blur">
              <div className="font-display text-2xl font-semibold text-mint">{big}</div>
              <p className="mt-1.5 text-sm leading-snug text-muted">{small}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-mint"
          />
        </div>
      </motion.div>
    </section>
  );
}
