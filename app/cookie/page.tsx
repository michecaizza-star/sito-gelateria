"use client";

import Link from "next/link";
import { contactInfo } from "@/lib/site-content";
import { ManageCookiePreferencesButton } from "@/components/site/manage-cookie-preferences-button";
import { useLocale } from "@/lib/i18n/locale-context";
import { renderWithPlaceholders } from "@/lib/rich-text";

export default function CookiePage() {
  const { t } = useLocale();
  const c = t.legal.cookie;

  const emailLink = (
    <a href={`mailto:${contactInfo.email}`} className="underline decoration-oro underline-offset-4">
      {contactInfo.email}
    </a>
  );
  const privacyLink = (
    <Link href="/privacy" className="underline decoration-oro underline-offset-4">
      {t.legal.privacyPolicyLabel}
    </Link>
  );
  const paypalLink = (
    <a
      href="https://www.paypal.com/it/webapps/mpp/ua/privacy-full"
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-oro underline-offset-4"
    >
      {t.legal.privacyNoticeLabel}
    </a>
  );

  function renderBody(body: string) {
    return body.split("\n\n").map((paragraph, i) => (
      <p key={i} className="mt-2">
        {renderWithPlaceholders(paragraph, {
          EMAIL: emailLink,
          PRIVACY_LINK: privacyLink,
          PAYPAL_LINK: paypalLink,
        })}
      </p>
    ));
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-28 md:px-10">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-oro">MARÌ</p>
      <h1 className="mt-3 font-display text-4xl text-notte">{c.title}</h1>
      <p className="mt-2 text-sm text-testo/50">{c.lastUpdated}</p>

      <ManageCookiePreferencesButton />

      <div className="mt-10 space-y-8 text-base leading-relaxed text-testo/80">
        <section>
          <h2 className="font-display text-xl text-notte">{c.s1.heading}</h2>
          {renderBody(c.s1.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s2.heading}</h2>
          {renderBody(c.s2.intro)}
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {c.s2.items.map((item) => (
              <li key={item.term}>
                <strong className="font-medium text-notte">{item.term}</strong> —{" "}
                {item.body}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s3.heading}</h2>
          {renderBody(c.s3.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s4.heading}</h2>
          {renderBody(c.s4.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s5.heading}</h2>
          {renderBody(c.s5.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s6.heading}</h2>
          {renderBody(c.s6.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{c.s7.heading}</h2>
          {renderBody(c.s7.body)}
        </section>
      </div>

      <Link
        href="/"
        className="mt-10 inline-block text-sm text-notte underline decoration-oro underline-offset-4"
      >
        {t.legal.backToHome}
      </Link>
    </main>
  );
}
