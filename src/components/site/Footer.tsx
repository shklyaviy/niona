"use client";

import { motion } from "framer-motion";
import { nav, site } from "@/lib/content";

type Props = {
  onConsult: () => void;
};

export function Footer({ onConsult }: Props) {
  return (
    <footer id="contacts" className="relative border-t border-white/10 pb-16 pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(201,169,98,0.08),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
              Контакты
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              {site.name} — {site.tagline.toLowerCase()}
            </h2>
            <p className="mt-6 max-w-md text-[var(--muted)]">
              Обращаясь за правовой защитой, вы получаете профессиональную
              конфиденциальность и оперативность — без лишних обещаний.
            </p>
            <div className="mt-10 space-y-3 text-sm">
              <a
                href={site.phoneHref}
                className="block text-lg font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block text-[var(--muted)] hover:text-[var(--accent)]"
              >
                {site.email}
              </a>
              <p className="text-[var(--muted)]">{site.address}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-6 py-3 text-sm"
              >
                WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-6 py-3 text-sm"
              >
                Telegram
              </motion.a>
              <button
                type="button"
                onClick={onConsult}
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#141210]"
              >
                Сценарий консультации
              </button>
            </div>
          </div>

          <nav className="flex flex-col gap-3 lg:items-end">
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-white/35">
              Навигация
            </span>
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[var(--muted)] transition hover:text-[var(--fg)] lg:text-right"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-10 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Все права защищены.</p>
          <p>
            Заполняя формы, вы подтверждаете совершеннолетие и согласие на обработку
            персональных данных (152-ФЗ).
          </p>
        </div>
      </div>
    </footer>
  );
}
