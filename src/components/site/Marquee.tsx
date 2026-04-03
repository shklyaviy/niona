"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/content";

export function Marquee() {
  const items = [...services.map((s) => s.title), ...services.map((s) => s.title)];

  return (
    <div className="relative border-y border-white/10 bg-[#07080c]/80 py-4 overflow-hidden">
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap font-[family-name:var(--font-display)] text-sm font-medium uppercase tracking-[0.2em] text-white/25"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      >
        {items.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-12">
            {t}
            <span className="text-[var(--accent)]/40">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
