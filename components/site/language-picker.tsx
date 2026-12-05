"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/site/logo";
import { LOCALES, type Locale } from "@/lib/i18n/locales";
import { useLocale } from "@/lib/i18n/locale-context";

const CHOSEN_KEY = "mari-locale-chosen";

/**
 * Selettore lingua mostrato al primo ingresso: resta sopra a tutto
 * (anche al popup newsletter e al banner cookie, che aspettano questa
 * scelta prima di mostrarsi — vedi i loro effect che controllano
 * CHOSEN_KEY/LOCALE_CHOSEN_EVENT) così la lingua è la prima decisione.
 */
export function LanguagePicker() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let shouldShow = true;
    try {
      if (window.localStorage.getItem(CHOSEN_KEY) === "1") shouldShow = false;
    } catch {
      // ignore unavailable storage
    }
    if (!shouldShow) return;
    const timer = setTimeout(() => setOpen(true), 250);
    return () => clearTimeout(timer);
  }, []);

  function choose(code: Locale) {
    setLocale(code);
    try {
      window.localStorage.setItem(CHOSEN_KEY, "1");
    } catch {
      // ignore unavailable storage
    }
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-notte/70"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[121] w-[92vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-avorio p-8 text-center shadow-2xl sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Scegli la lingua / Choose your language"
          >
            <Logo size={56} className="mx-auto" />

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              {t.languagePicker.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl italic text-notte">
              {t.languagePicker.title}
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {LOCALES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => choose(l.code)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border px-4 py-5 transition-colors ${
                    locale === l.code
                      ? "border-oro bg-oro/10"
                      : "border-notte/10 hover:border-notte/30"
                  }`}
                >
                  <span className="text-3xl leading-none">{l.flag}</span>
                  <span className="text-sm font-medium text-notte">{l.label}</span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs text-testo/40">{t.languagePicker.subtitle}</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
