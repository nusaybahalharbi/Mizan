"use client";

import { SectionHeader, Reveal, Stagger, StaggerItem } from "./ui/primitives";
import { PROBLEMS } from "@/lib/content";
import { AlertTriangle } from "lucide-react";

export default function Problem() {
  return (
    <section id="problem" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="The problem"
          title="Compliance and security run on people, spreadsheets, and time."
          intro="The most regulated organizations in the Kingdom do their most critical work by hand — slowly, expensively, and always one step behind the next regulation."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {PROBLEMS.map(([t, d]) => (
              <StaggerItem key={t}>
                <div className="glass h-full rounded-2xl p-6">
                  <AlertTriangle className="text-gold" size={20} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-paper">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="glass-strong rounded-2xl p-7 shadow-card">
              <p className="kicker mb-6">The cost, quantified</p>
              <div className="space-y-7">
                {[
                  ["Weeks → months", "to complete one compliance cycle, by hand"],
                  ["~50%", "of senior security & GRC roles in KSA sit unfilled"],
                  ["~33%", "of Saudi cyber spend is government & defense"],
                ].map(([big, small]) => (
                  <div key={big}>
                    <div className="font-display text-3xl font-semibold text-mint">{big}</div>
                    <p className="mt-1 text-sm text-muted">{small}</p>
                  </div>
                ))}
              </div>
              <p className="mt-7 border-t border-line/60 pt-5 text-sm leading-relaxed text-paper/80">
                The work is mandatory. The labor to do it by hand doesn&rsquo;t exist.
                That gap is the opportunity.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
