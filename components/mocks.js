"use client";

import { motion } from "framer-motion";
import { Counter } from "./ui/primitives";
import {
  ShieldCheck, FileCheck2, Activity, AlertOctagon, Globe, Languages, TrendingDown, TrendingUp,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

function Bar({ label, pct, color = "#2DBE93", delay = 0, value }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">{label}</span>
        <span className="font-mono text-paper/80">{value ?? `${pct}%`}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line/60">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, ease: EASE, delay }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

function Chrome({ title, icon: Icon, children }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line/70 bg-ink/70 shadow-card backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <div className="ml-2 flex items-center gap-2 text-xs text-muted">
          <Icon size={13} className="text-mint" />
          {title}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export function GRCMock() {
  return (
    <Chrome title="GRC Expert — Compliance posture" icon={ShieldCheck}>
      <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
        <div className="flex flex-col items-center justify-center rounded-xl bg-surface/50 p-4">
          <div className="relative h-24 w-24">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#1E3A32" strokeWidth="9" />
              <motion.circle
                cx="50" cy="50" r="42" fill="none" stroke="#2DBE93" strokeWidth="9" strokeLinecap="round"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 * (1 - 0.86) }}
                transition={{ duration: 1.4, ease: EASE }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-display text-2xl font-semibold text-paper">
                  <Counter value={86} suffix="%" />
                </div>
                <div className="text-[10px] text-muted">ML3 ready</div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-mint">
            <FileCheck2 size={12} /> <Counter value={1240} /> controls mapped
          </div>
        </div>
        <div className="space-y-3.5">
          <Bar label="SAMA CSF" pct={86} delay={0.1} />
          <Bar label="NCA ECC / ECC-2" pct={78} delay={0.2} />
          <Bar label="PDPL" pct={92} color="#C9A86A" delay={0.3} />
          <Bar label="ISO 27001" pct={71} delay={0.4} />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-2 rounded-lg bg-mint/10 px-3 py-2 text-xs text-mint"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-mint" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Evidence pack generated — 38 artifacts, audit-ready
          </motion.div>
        </div>
      </div>
    </Chrome>
  );
}

export function SOCMock() {
  const rows = [
    ["Critical", "Lateral movement detected", "#F87171", "T1021"],
    ["High", "Anomalous OAuth grant", "#C9A86A", "T1098"],
    ["Medium", "Impossible-travel sign-in", "#2DBE93", "T1078"],
  ];
  return (
    <Chrome title="SOC AI — Incident triage" icon={Activity}>
      <div className="mb-4 flex items-center justify-between rounded-xl bg-surface/50 px-4 py-3">
        <div>
          <div className="text-[11px] text-muted">Mean time to explain</div>
          <div className="font-display text-xl font-semibold text-paper">
            <Counter value={11} suffix="s" />
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] text-muted">Noise reduced</div>
          <div className="font-display text-xl font-semibold text-mint">
            <Counter value={94} suffix="%" />
          </div>
        </div>
      </div>
      <div className="space-y-2.5">
        {rows.map(([sev, desc, color, mitre], i) => (
          <motion.div
            key={desc}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.18, ease: EASE }}
            className="flex items-center gap-3 rounded-xl border border-line/60 bg-ink/60 px-3.5 py-3"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full" style={{ background: color }} />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: color }} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm text-paper">{desc}</div>
              <div className="text-[11px] text-faint">Prioritized · root cause identified</div>
            </div>
            <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">{mitre}</span>
          </motion.div>
        ))}
      </div>
    </Chrome>
  );
}

export function MarketingMock() {
  const ch = [
    ["Google Ads", 82, "#2DBE93", "Healthy"],
    ["Meta", 64, "#2DBE93", "Healthy"],
    ["TikTok", 88, "#F87171", "Overspend"],
    ["LinkedIn", 41, "#C9A86A", "Underused"],
  ];
  return (
    <Chrome title="Marketing Intelligence — Spend analysis" icon={TrendingUp}>
      <div className="mb-4 flex items-center justify-between rounded-xl bg-surface/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <TrendingDown size={16} className="text-mint" />
          <span className="text-xs text-muted">Wasted spend found this month</span>
        </div>
        <div className="font-display text-xl font-semibold text-mint">
          SAR <Counter value={184} />K
        </div>
      </div>
      <div className="space-y-3.5">
        {ch.map(([label, pct, color, tag], i) => (
          <div key={label}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted">{label}</span>
              <span className="font-mono" style={{ color }}>{tag}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-line/60">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.12 }}
                className="h-full rounded-full"
                style={{ background: color }}
              />
            </div>
          </div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-4 rounded-lg bg-gold/10 px-3 py-2 text-xs text-gold-soft"
      >
        Recommendation: shift 18% of TikTok budget to LinkedIn → +12% projected ROAS
      </motion.div>
    </Chrome>
  );
}

export function HajjMock() {
  const lines = [
    { who: "Officer · العربية", text: "السلام عليكم، كيف أساعدك؟", rtl: true, side: "right" },
    { who: "Detected: Urdu", text: "میں اپنے گروپ سے بچھڑ گیا ہوں", rtl: true, side: "left" },
    { who: "Live translation → العربية", text: "لقد انفصلتُ عن مجموعتي.", rtl: true, side: "right", hl: true },
  ];
  return (
    <Chrome title="Hajj & Umrah AI — Field interpreter" icon={Languages}>
      <div className="mb-3 flex items-center gap-2 rounded-lg bg-surface/50 px-3 py-2 text-[11px] text-muted">
        <Globe size={13} className="text-mint" />
        Auto-detecting language
        <span className="ml-1 inline-flex gap-1">
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
              className="h-1.5 w-1.5 rounded-full bg-mint"
            />
          ))}
        </span>
      </div>
      <div className="space-y-3">
        {lines.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.5, ease: EASE }}
            className={`flex ${l.side === "right" ? "justify-end" : "justify-start"}`}
          >
            <div
              dir={l.rtl ? "rtl" : "ltr"}
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                l.hl
                  ? "bg-mint/15 text-paper ring-1 ring-mint/40"
                  : l.side === "right"
                  ? "bg-emerald/25 text-paper"
                  : "bg-surface text-paper/90"
              }`}
            >
              <div className="mb-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">{l.who}</div>
              <div className="font-arabic text-sm leading-relaxed">{l.text}</div>
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1 }}
          className="flex items-center justify-center gap-2 pt-1 text-[11px] text-mint"
        >
          <AlertOctagon size={12} /> Emergency mode available · works offline
        </motion.div>
      </div>
    </Chrome>
  );
}

export const MOCKS = { grc: GRCMock, soc: SOCMock, marketing: MarketingMock, hajj: HajjMock };
