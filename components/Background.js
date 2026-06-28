"use client";

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 mesh opacity-90" />
      <div className="absolute inset-0 grid-faint opacity-[0.55]" />
      {/* drifting orbs */}
      <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-emerald/20 blur-[120px] animate-drift-slow" />
      <div className="absolute right-[-10%] top-1/3 h-[380px] w-[380px] rounded-full bg-gold/10 blur-[130px] animate-drift" />
      <div className="absolute bottom-[-10%] left-1/3 h-[460px] w-[460px] rounded-full bg-mint/10 blur-[140px] animate-drift-slow" />
      {/* top + bottom fade for depth */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
