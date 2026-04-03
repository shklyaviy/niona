"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { services, site } from "@/lib/content";
import { clsx } from "clsx";

type Step = 0 | 1 | 2 | 3;

const urgency = [
  { id: "now", label: "Срочно, нужен ответ сегодня" },
  { id: "week", label: "В течение недели" },
  { id: "plan", label: "Планирую заранее" },
] as const;

const channels = [
  { id: "call", label: "Звонок" },
  { id: "wa", label: "WhatsApp" },
  { id: "tg", label: "Telegram" },
  { id: "email", label: "Почта" },
] as const;

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ConsultationWizard({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>(0);
  const [topic, setTopic] = useState<string | null>(null);
  const [urg, setUrg] = useState<string | null>(null);
  const [channel, setChannel] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reset = useCallback(() => {
    setStep(0);
    setTopic(null);
    setUrg(null);
    setChannel(null);
    setName("");
    setPhone("");
    setAgree(false);
    setSubmitted(false);
  }, []);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(reset, 400);
  }, [onClose, reset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree || !name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const progress = ((step + 1) / 4) * 100;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            role="presentation"
            className="fixed inset-0 z-[100] cursor-default bg-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="wizard-title"
            className="fixed left-1/2 top-1/2 z-[101] w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass max-h-[85svh] overflow-y-auto rounded-3xl border border-white/15 p-8 shadow-2xl">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">
                    Маршрут консультации
                  </p>
                  <h2 id="wizard-title" className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold">
                    {submitted ? "Запрос принят" : "Соберём контекст за 1 минуту"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  Закрыть
                </button>
              </div>

              <div className="mb-8 h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-[var(--accent)]"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              {submitted ? (
                <div className="space-y-4 text-[var(--muted)]">
                  <p>
                    Спасибо, {name.trim()}. Мы получили ваш запрос по теме «{topic}» с
                    приоритетом «{urgency.find((u) => u.id === urg)?.label ?? ""}».
                  </p>
                  <p>
                    Следующий шаг — свяжемся удобным способом ({channel}). Если нужно
                    срочно, позвоните:{" "}
                    <a href={site.phoneHref} className="text-[var(--accent)]">
                      {site.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 w-full rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210]"
                  >
                    На главную
                  </button>
                </div>
              ) : (
                <>
                  {step === 0 && (
                    <div className="space-y-3">
                      <p className="text-sm text-[var(--muted)]">1. Что ближе к вашей ситуации?</p>
                      <div className="flex max-h-52 flex-col gap-2 overflow-y-auto pr-1">
                        {services.map((s) => (
                          <button
                            key={s.title}
                            type="button"
                            onClick={() => setTopic(s.title)}
                            className={clsx(
                              "rounded-2xl border px-4 py-3 text-left text-sm transition",
                              topic === s.title
                                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--fg)]"
                                : "border-white/10 text-[var(--muted)] hover:border-white/25",
                            )}
                          >
                            {s.title}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        disabled={!topic}
                        onClick={() => setStep(1)}
                        className="mt-4 w-full rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210] disabled:opacity-40"
                      >
                        Далее
                      </button>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-3">
                      <p className="text-sm text-[var(--muted)]">2. Насколько срочно?</p>
                      {urgency.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setUrg(u.id)}
                          className={clsx(
                            "w-full rounded-2xl border px-4 py-3 text-left text-sm transition",
                            urg === u.id
                              ? "border-[var(--accent)] bg-[var(--accent)]/10"
                              : "border-white/10 text-[var(--muted)] hover:border-white/25",
                          )}
                        >
                          {u.label}
                        </button>
                      ))}
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          className="flex-1 rounded-2xl border border-white/15 py-3 text-sm"
                        >
                          Назад
                        </button>
                        <button
                          type="button"
                          disabled={!urg}
                          onClick={() => setStep(2)}
                          className="flex-1 rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210] disabled:opacity-40"
                        >
                          Далее
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-3">
                      <p className="text-sm text-[var(--muted)]">3. Удобный канал связи</p>
                      <div className="grid grid-cols-2 gap-2">
                        {channels.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setChannel(c.id)}
                            className={clsx(
                              "rounded-2xl border px-3 py-3 text-sm transition",
                              channel === c.id
                                ? "border-[var(--accent)] bg-[var(--accent)]/10"
                                : "border-white/10 text-[var(--muted)] hover:border-white/25",
                            )}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 rounded-2xl border border-white/15 py-3 text-sm"
                        >
                          Назад
                        </button>
                        <button
                          type="button"
                          disabled={!channel}
                          onClick={() => setStep(3)}
                          className="flex-1 rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210] disabled:opacity-40"
                        >
                          Далее
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <form onSubmit={submit} className="space-y-4">
                      <p className="text-sm text-[var(--muted)]">4. Контакт и согласие</p>
                      <input
                        required
                        placeholder="Имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none ring-[var(--accent)]/40 focus:ring-2"
                      />
                      <input
                        required
                        placeholder="Телефон"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none ring-[var(--accent)]/40 focus:ring-2"
                      />
                      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--muted)]">
                        <input
                          type="checkbox"
                          checked={agree}
                          onChange={(e) => setAgree(e.target.checked)}
                          className="mt-1 accent-[var(--accent)]"
                        />
                        <span>
                          Даю согласие на обработку персональных данных в соответствии с
                          152-ФЗ и политикой конфиденциальности. *
                        </span>
                      </label>
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 rounded-2xl border border-white/15 py-3 text-sm"
                        >
                          Назад
                        </button>
                        <button
                          type="submit"
                          disabled={!agree}
                          className="flex-1 rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[#141210] disabled:opacity-40"
                        >
                          Отправить
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
