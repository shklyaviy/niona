"use client";

import { motion } from "framer-motion";
import { advantages } from "@/lib/content";
import { SectionReveal } from "./SectionReveal";

export function AdvantagesSection() {
  return (
    <section id="advantages" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Почему мы
          </p>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            Преимущества без деклараций — только то, что влияет на результат
          </h2>
        </SectionReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {advantages.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0e1018]/90 p-10 transition-colors hover:border-[var(--accent)]/25"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--accent)]/5 blur-3xl transition group-hover:bg-[var(--accent)]/10" />
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                {a.title}
              </h3>
              <p className="mt-4 text-[var(--muted)] leading-relaxed">{a.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
