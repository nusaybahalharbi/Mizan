"use client";

import { SectionHeader, Stagger, StaggerItem } from "./ui/primitives";
import { WHY_NOW } from "@/lib/content";
import { FileCheck, BrainCircuit, ServerCog } from "lucide-react";

const ICONS = { FileCheck, BrainCircuit, ServerCog };

export default function WhyNow() {
  return (
    <section id="why-now" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeader
          kicker="Why now"
          title="Three forces just converged — for the first time."
          intro="This window did not exist eighteen months ago. Each force on its own is interesting. Together, they make Mizan inevitable."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3" stagger={0.1}>
          {WHY_NOW.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <StaggerItem key={f.title}>
                <div className="group glass relative h-full overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/30">
                  <div className="font-mono text-5xl font-semibold text-line/80 transition-colors group-hover:text-mint/20">
                    0{i + 1}
                  </div>
                  <Icon className="mt-4 text-mint" size={26} />
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-paper">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
