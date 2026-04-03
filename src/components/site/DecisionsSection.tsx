"use client";

import { motion } from "framer-motion";
import { decisions } from "@/lib/content";
import { SectionReveal } from "./SectionReveal";

export function DecisionsSection() {
  return (
    <section id="decisions" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Практика
          </p>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            Судебные решения — фрагменты направлений
          </h2>
          <p className="mt-6 max-w-xl text-[var(--muted)]">
            Подборка тем из реальных кейсов. Полный перечень и детали — при личной
            консультации.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {decisions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#10121a] p-6 transition hover:border-[var(--accent)]/30"
            >
              <span className="inline-block rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[var(--accent)]">
                {d.tag}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug">
                {d.title}
              </h3>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-[var(--accent)]/40 to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
