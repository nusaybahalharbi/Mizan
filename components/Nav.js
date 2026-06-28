"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logomark from "./Logomark";
import { NAV } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled ? "border-b border-line/50 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <Logomark size={26} />
            <span className="font-display text-lg font-semibold tracking-wide text-paper">MIZAN</span>
            <span className="font-arabic text-sm text-gold/70" dir="rtl">ميزان</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="text-sm text-muted transition-colors hover:text-paper"
              >
                {n.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#invest" className="hidden btn-primary !px-5 !py-2.5 text-sm sm:inline-flex">
              Invest
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-b border-line/50 bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x grid gap-1 py-4">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-paper"
                >
                  {n.label}
                </a>
              ))}
              <a href="#invest" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
                Invest
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
