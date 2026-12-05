"use client";

import { REOPEN_COOKIE_BANNER_EVENT } from "@/lib/cookie-consent";
import { useLocale } from "@/lib/i18n/locale-context";

export function ManageCookiePreferencesButton() {
  const { t } = useLocale();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REOPEN_COOKIE_BANNER_EVENT))}
      className="mt-4 inline-block rounded-full bg-notte px-5 py-2.5 text-sm font-medium text-avorio transition-colors hover:bg-mari"
    >
      {t.legal.cookie.managePreferencesButton}
    </button>
  );
}
