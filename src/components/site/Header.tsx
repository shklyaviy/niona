"use client";

import { AnimatePresence, motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { clsx } from "clsx";
import { useState } from "react";
import { nav, site } from "@/lib/content";

type Props = {
  onConsult: () => void;
};

export function Header({ onConsult }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 120], [0.35, 0.92]);
  const headerBlur = useTransform(scrollY, [0, 120], [8, 20]);
  const backgroundColor = useMotionTemplate`rgba(8, 9, 12, ${headerBg})`;
  const backdropFilter = useMotionTemplate`blur(${headerBlur}px)`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5"
      style={{ backgroundColor, backdropFilter }}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <a
          href="#hero"
          onClick={closeMenu}
          className="group flex items-baseline gap-2 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--fg)] md:text-xl"
        >
          <span className="bg-gradient-to-br from-[var(--accent)] to-[#8a7348] bg-clip-text text-transparent">
            {site.name}
          </span>
          <span className="hidden text-xs font-normal text-[var(--muted)] sm:inline">
            {site.tagline.split(" ")[0]}…
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.slice(1, -1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={site.phoneHref}
            className="hidden text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)] md:block"
          >
            {site.phone}
          </a>
          <button
            type="button"
            onClick={onConsult}
            className={clsx(
              "hidden rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#141210] sm:inline-flex",
              "shadow-[0_0_24px_-4px_rgba(201,169,98,0.45)] transition hover:brightness-110 active:scale-[0.98]",
            )}
          >
            Консультация
          </button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 lg:hidden"
          >
            <span
              className={clsx(
                "h-0.5 w-5 origin-center bg-[var(--fg)] transition",
                menuOpen && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={clsx("h-0.5 w-5 bg-[var(--fg)] transition", menuOpen && "opacity-0")}
            />
            <span
              className={clsx(
                "h-0.5 w-5 origin-center bg-[var(--fg)] transition",
                menuOpen && "-translate-y-[7px] -rotate-45",
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#08090e]/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-6">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-[var(--muted)] transition hover:bg-white/5 hover:text-[var(--fg)]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onConsult();
                }}
                className="mt-4 rounded-full bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210]"
              >
                Сценарий консультации
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
