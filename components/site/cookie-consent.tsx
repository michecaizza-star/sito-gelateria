"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  readCookieConsent,
  writeCookieConsent,
  REOPEN_COOKIE_BANNER_EVENT,
  type CookieConsent,
} from "@/lib/cookie-consent";
import { useLocale, LOCALE_CHOSEN_EVENT } from "@/lib/i18n/locale-context";

const LOCALE_CHOSEN_KEY = "mari-locale-chosen";

export function CookieConsentBanner() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readCookieConsent();
    if (existing) return;

    // Non si mostra finché la lingua non è stata scelta, per non
    // sovrapporsi al selettore lingua che ha sempre la precedenza.
    let timer: ReturnType<typeof setTimeout> | undefined;
    function scheduleShow() {
      timer = setTimeout(() => setOpen(true), 900);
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

  useEffect(() => {
    function onReopen() {
      const existing = readCookieConsent();
      setAnalytics(existing?.analytics ?? false);
      setMarketing(existing?.marketing ?? false);
      setCustomizing(true);
      setOpen(true);
    }
    window.addEventListener(REOPEN_COOKIE_BANNER_EVENT, onReopen);
    return () => window.removeEventListener(REOPEN_COOKIE_BANNER_EVENT, onReopen);
  }, []);

  function save(consent: CookieConsent) {
    writeCookieConsent(consent);
    setOpen(false);
    setCustomizing(false);
  }

  function acceptAll() {
    save({ necessary: true, analytics: true, marketing: true, decidedAt: new Date().toISOString() });
  }

  function rejectAll() {
    save({ necessary: true, analytics: false, marketing: false, decidedAt: new Date().toISOString() });
  }

  function savePreferences() {
    save({ necessary: true, analytics, marketing, decidedAt: new Date().toISOString() });
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[90] px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-notte/10 bg-avorio p-6 shadow-2xl sm:p-8">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-oro" />
              <div>
                <p className="font-display text-lg italic text-notte">{t.cookieBanner.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-testo/70">
                  {t.cookieBanner.descriptionPre}{" "}
                  <Link href="/cookie" className="underline decoration-oro underline-offset-4">
                    {t.cookieBanner.descriptionLink}
                  </Link>
                  .
                </p>
              </div>
            </div>

            {customizing && (
              <div className="mt-5 space-y-3 border-t border-notte/10 pt-5">
                <label className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-testo/70">
                    {t.cookieBanner.necessaryLabel}{" "}
                    <span className="text-testo/40">{t.cookieBanner.necessaryNote}</span>
                  </span>
                  <input type="checkbox" checked disabled className="h-4 w-4 accent-notte" />
                </label>
                <label className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-testo/70">{t.cookieBanner.statisticsLabel}</span>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="h-4 w-4 accent-notte"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-testo/70">{t.cookieBanner.marketingLabel}</span>
                  <input
                    type="checkbox"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                    className="h-4 w-4 accent-notte"
                  />
                </label>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-full bg-notte px-5 py-2.5 text-sm font-medium text-avorio transition-colors hover:bg-mari"
              >
                {t.cookieBanner.acceptAll}
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="rounded-full border border-notte/20 px-5 py-2.5 text-sm font-medium text-notte transition-colors hover:border-notte"
              >
                {t.cookieBanner.rejectAll}
              </button>
              {customizing ? (
                <button
                  type="button"
                  onClick={savePreferences}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                    "bg-oro text-notte hover:bg-notte hover:text-avorio"
                  )}
                >
                  {t.cookieBanner.savePreferences}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCustomizing(true)}
                  className="text-sm font-medium text-notte underline decoration-oro underline-offset-4"
                >
                  {t.cookieBanner.customize}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
