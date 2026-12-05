"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { useLocale, LOCALE_CHOSEN_EVENT } from "@/lib/i18n/locale-context";

const SUBSCRIBED_KEY = "mari-newsletter-subscribed";
const DISMISSED_AT_KEY = "mari-newsletter-dismissed-at";
const LOCALE_CHOSEN_KEY = "mari-locale-chosen";
const RESHOW_AFTER_MS = 7 * 24 * 60 * 60 * 1000; // 7 giorni

export function NewsletterPopup() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let shouldShow = true;
    try {
      if (window.localStorage.getItem(SUBSCRIBED_KEY) === "1") {
        shouldShow = false;
      } else {
        const dismissedAt = Number(window.localStorage.getItem(DISMISSED_AT_KEY) ?? 0);
        if (dismissedAt && Date.now() - dismissedAt < RESHOW_AFTER_MS) {
          shouldShow = false;
        }
      }
    } catch {
      // ignore unavailable storage
    }
    if (!shouldShow) return;

    // Non si mostra finché la lingua non è stata scelta (o non era già
    // stata scelta in una visita precedente), per non sovrapporsi al
    // selettore lingua che ha sempre la precedenza al primo ingresso.
    let timer: ReturnType<typeof setTimeout> | undefined;
    function scheduleShow() {
      timer = setTimeout(() => setOpen(true), 1400);
    }
    try {
      if (window.localStorage.getItem(LOCALE_CHOSEN_KEY) === "1") {
        scheduleShow();
        return;
      }
    } catch {
      scheduleShow();
      return;
    }
    function onLocaleChosen() {
      window.removeEventListener(LOCALE_CHOSEN_EVENT, onLocaleChosen);
      scheduleShow();
    }
    window.addEventListener(LOCALE_CHOSEN_EVENT, onLocaleChosen);
    return () => {
      window.removeEventListener(LOCALE_CHOSEN_EVENT, onLocaleChosen);
      if (timer) clearTimeout(timer);
    };
  }, []);

  function markSubscribed() {
    try {
      window.localStorage.setItem(SUBSCRIBED_KEY, "1");
    } catch {
      // ignore unavailable storage
    }
  }

  function dismiss() {
    setOpen(false);
    try {
      window.localStorage.setItem(DISMISSED_AT_KEY, String(Date.now()));
    } catch {
      // ignore unavailable storage
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 z-[95] bg-notte/60"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[96] w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-avorio p-8 text-center shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Chiudi"
              className="absolute right-5 top-5 text-testo/50 hover:text-notte"
            >
              <X className="h-5 w-5" />
            </button>

            <Logo size={56} className="mx-auto" />

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              {t.languagePicker.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl italic text-notte">
              {t.newsletter.title}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-testo/70">
              {t.newsletter.subtitlePopup}
            </p>

            <NewsletterForm onSubscribed={markSubscribed} />

            <p className="mt-4 text-xs text-testo/40">
              {t.newsletter.disclaimerPopup}
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
