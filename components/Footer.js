"use client";

import Logomark from "./Logomark";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/50 py-12">
      <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <Logomark size={24} />
          <span className="font-display text-base font-semibold tracking-wide text-paper">MIZAN</span>
          <span className="font-arabic text-sm text-gold/60" dir="rtl">ميزان</span>
        </div>
        <p className="max-w-md text-sm text-muted">
          The trusted AI partner for the GCC&rsquo;s regulated economy. The first product is the door.
          The platform is the company.
        </p>
        <p className="font-mono text-xs text-faint">© {new Date().getFullYear()} Mizan · Riyadh, KSA</p>
      </div>
    </footer>
  );
}
