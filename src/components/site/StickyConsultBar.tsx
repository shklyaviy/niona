"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/content";

type Props = {
  onOpenWizard: () => void;
};

export function StickyConsultBar({ onOpenWizard }: Props) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [400, 700], [120, 0]);
  const opacity = useTransform(scrollY, [400, 650], [0, 1]);

  return (
    <motion.div
      style={{ y, opacity }}
      className="pointer-events-none fixed bottom-6 left-1/2 z-40 w-[min(92vw,480px)] -translate-x-1/2 md:bottom-10"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-full border border-white/15 bg-[#0a0c12]/95 px-4 py-3 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="min-w-0 pl-2">
          <p className="truncate text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Ответ в день обращения
          </p>
          <p className="truncate text-sm text-[var(--fg)]">{site.phone}</p>
        </div>
        <button
          type="button"
          onClick={onOpenWizard}
          className="shrink-0 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#141210]"
        >
          Маршрут
        </button>
      </div>
    </motion.div>
  );
}
