"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { site, trustLine } from "@/lib/content";

type Props = {
  onConsult: () => void;
};

export function Hero({ onConsult }: Props) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, 180]);
  const y2 = useTransform(scrollY, [0, 600], [0, 90]);
  const y3 = useTransform(scrollY, [0, 600], [0, -40]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.15]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.96]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] overflow-hidden pt-24 pb-20 md:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ y: y1, opacity }}
          className="absolute -left-1/4 top-0 h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,98,0.14),transparent_65%)]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -right-1/3 bottom-0 h-[55vh] w-[55vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(88,120,200,0.08),transparent_70%)]"
        />
        <div className="noise absolute inset-0 opacity-[0.35]" aria-hidden />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-12 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <motion.div style={{ y: y3, scale }} className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
          >
            Юристы · Астрахань · дистанционно по РФ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight text-[var(--fg)]"
          >
            Право без лишнего шума:{" "}
            <span className="bg-gradient-to-r from-[var(--fg)] via-[var(--muted)] to-[var(--fg)] bg-clip-text text-transparent">
              банкротство
            </span>
            , суды и споры с банками
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
          >
            {site.tagline}. Конфиденциально, по договору, с понятной стратегией — от
            диагностики ситуации до решения суда.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onConsult}
              className="group relative overflow-hidden rounded-full bg-[var(--accent)] px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#141210] transition hover:brightness-110"
            >
              <span className="relative z-10">Подобрать сценарий консультации</span>
              <span className="absolute inset-0 translate-y-full bg-white/25 transition group-hover:translate-y-0" />
            </button>
            <div className="flex flex-wrap gap-3 text-sm">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-3 text-[var(--muted)] transition hover:border-[var(--accent)]/50 hover:text-[var(--fg)]"
              >
                WhatsApp
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-3 text-[var(--muted)] transition hover:border-[var(--accent)]/50 hover:text-[var(--fg)]"
              >
                Telegram
              </a>
            </div>
          </motion.div>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-white/35">
            {trustLine}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative w-full max-w-sm shrink-0 md:pb-4"
        >
          <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8">
            <div className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              Быстрый вход в диалог
            </div>
            <ul className="space-y-4 text-sm text-[var(--muted)]">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                Выберите тему и срочность — мы предложим формат: звонок, чат или
                документы.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                Первичная оценка без «продажных» обещаний: факты, риски, следующий шаг.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                Договор и оплата безналом — прозрачные этапы и отчётность.
              </li>
            </ul>
            <button
              type="button"
              onClick={onConsult}
              className="mt-8 w-full rounded-2xl border border-white/15 py-3 text-sm font-medium text-[var(--fg)] transition hover:bg-white/5"
            >
              Пройти маршрут →
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">Скролл</span>
        <span className="h-10 w-px bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </motion.div>
    </section>
  );
}
