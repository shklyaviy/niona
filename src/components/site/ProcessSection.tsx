"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/lib/content";
import { SectionReveal } from "./SectionReveal";

export function ProcessSection() {
  const block = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: block,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Как работаем
          </p>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            Прозрачный маршрут: от первого контакта до решения
          </h2>
          <p className="mt-6 max-w-xl text-[var(--muted)]">
            Не одна кнопка «оставить заявку», а понятная последовательность — вы всегда
            знаете этап и следующий шаг.
          </p>
        </SectionReveal>

        <div
          ref={block}
          className="relative mt-20 grid gap-12 md:grid-cols-[3rem_1fr] md:items-stretch"
        >
          <div className="relative hidden md:block">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
            <motion.div
              className="absolute left-1/2 top-0 h-full w-px origin-top -translate-x-1/2 bg-gradient-to-b from-[var(--accent)] to-[#5c4d2a]"
              style={{ scaleY: lineScale }}
            />
          </div>

          <ul className="space-y-16">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative flex gap-8 md:gap-12"
              >
                <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-white/[0.07] md:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[var(--muted)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
