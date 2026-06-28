"use client";

import { motion } from "framer-motion";

// A minimal "mizan" (balance) mark that gently settles into balance.
export default function Logomark({ size = 28, className = "" }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      initial="rest"
      whileHover="tip"
      animate="rest"
    >
      {/* pivot */}
      <motion.g
        variants={{
          rest: { rotate: 0 },
          tip: { rotate: -7 },
        }}
        transition={{ type: "spring", stiffness: 120, damping: 8 }}
        style={{ transformOrigin: "24px 16px" }}
      >
        {/* beam */}
        <line x1="8" y1="16" x2="40" y2="16" stroke="#C9A86A" strokeWidth="2.4" strokeLinecap="round" />
        {/* left pan string + node */}
        <circle cx="8" cy="16" r="2.4" fill="#35D6A4" />
        {/* right pan string + node */}
        <circle cx="40" cy="16" r="2.4" fill="#35D6A4" />
      </motion.g>
      {/* mast */}
      <line x1="24" y1="16" x2="24" y2="40" stroke="#C9A86A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="13" r="3" fill="#2DBE93" />
      {/* base */}
      <line x1="17" y1="40" x2="31" y2="40" stroke="#C9A86A" strokeWidth="2.4" strokeLinecap="round" />
    </motion.svg>
  );
}
