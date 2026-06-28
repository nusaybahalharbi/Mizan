"use client";

import { Reveal } from "./ui/primitives";
import { Building2, Landmark, Globe2 } from "lucide-react";

const ANCHORS = [
  { icon: Building2, label: "Enterprises", note: "Banks, fintech, insurance, healthcare" },
  { icon: Landmark, label: "Government", note: "Ministries, regulators, public safety" },
  { icon: Globe2, label: "The GCC", note: "One platform, replicated across markets" },
];

export default function Vision() {
  return (
    <section id="vision" className="relative py-28 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="kicker mb-5">The company</p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-4xl font-display text-2xl font-medium leading-[1.35] tracking-tight text-paper sm:text-3xl md:text-[2.4rem] md:leading-[1.3]">
            We are building the{" "}
            <span className="text-gradient">leading enterprise AI company</span> in
            Saudi Arabia — the operational AI layer that regulated institutions
            run on. The first product is the door.{" "}
            <span className="text-gold-grad">The platform is the company.</span>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {ANCHORS.map((a, i) => (
            <Reveal key={a.label} delay={0.1 + i * 0.08}>
              <div className="group glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint/30">
                <a.icon className="text-mint" size={24} />
                <h3 className="mt-5 font-display text-xl font-semibold text-paper">{a.label}</h3>
                <p className="mt-1.5 text-sm text-muted">{a.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
