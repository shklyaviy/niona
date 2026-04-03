"use client";

import { SectionReveal } from "./SectionReveal";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionReveal>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
              О нас
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
              Правовая защита без лишнего шума
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-[var(--muted)]">
              Обращаясь к нам, вы можете рассчитывать на профессиональную конфиденциальность
              и оперативность: от банкротства и споров с банками до жилья, семьи и
              исполнительного производства. Работаем так же качественно, как в офисе — с
              официальным договором и безналичным расчётом.
            </p>
          </SectionReveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--accent)]/20 via-transparent to-blue-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e1018] p-10">
              <p className="font-[family-name:var(--font-display)] text-2xl font-medium leading-snug text-[var(--fg)]">
                Банкротство — зачастую лучший выход из кризиса: помогает сохранить репутацию
                и законно закрыть долговую нагрузку.
              </p>
              <p className="mt-6 text-sm text-[var(--muted)]">
                Онлайн-сопровождение без обязательных личных встреч — в любом городе.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
