"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { heroQuote } from "@/lib/content";
import { SectionReveal } from "./SectionReveal";

export function QuoteSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <SectionReveal>
          <motion.blockquote style={{ y }} className="relative">
            <p className="font-[family-name:var(--font-display)] text-3xl font-medium leading-tight text-[var(--fg)] md:text-5xl md:leading-tight">
              «{heroQuote.text}»
            </p>
            <footer className="mt-10 font-mono text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
              {heroQuote.author}
            </footer>
          </motion.blockquote>
        </SectionReveal>
      </div>
    </section>
  );
}
