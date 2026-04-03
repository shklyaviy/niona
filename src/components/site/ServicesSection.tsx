"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/content";
import { SectionReveal } from "./SectionReveal";

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Услуги
          </p>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            Направления, в которых мы усиливаем вашу позицию
          </h2>
          <p className="mt-6 max-w-xl text-[var(--muted)]">
            Листайте ленту — полный спектр споров и процедур из практики офиса в
            Астрахани.
          </p>
        </SectionReveal>
      </div>

      <div className="mt-14 -mx-5 md:-mx-8">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 md:gap-6 md:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.04 }}
              whileHover={{ y: -8, transition: { duration: 0.35 } }}
              className="relative w-[min(78vw,300px)] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#12141c] to-[#0a0c12] p-8 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.65)]"
            >
              <span className="font-mono text-[10px] text-white/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.hint}</p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
