"use client";

import Link from "next/link";
import { contactInfo, FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "@/lib/site-content";
import { useLocale } from "@/lib/i18n/locale-context";
import { renderWithPlaceholders } from "@/lib/rich-text";

// TODO: testo predisposto come base standard per un e-commerce alimentare
// italiano B2C; far verificare/validare da un legale prima della
// pubblicazione definitiva. Manca ancora il telefono aziendale reale
// (vedi TODO su contactInfo in lib/site-content.ts).
// Le traduzioni EN/ES/FR descrivono le stesse condizioni regolate dalla
// legge italiana, che resta la normativa di riferimento indipendentemente
// dalla lingua in cui l'utente legge la pagina.
export default function TerminiVenditaPage() {
  const { t } = useLocale();
  const s = t.legal.termini;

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
  const cookieLink = (
    <Link href="/cookie" className="underline decoration-oro underline-offset-4">
      {t.legal.cookiePolicyLabel}
    </Link>
  );
  const odrLink = (
    <a
      href="https://ec.europa.eu/consumers/odr"
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-oro underline-offset-4"
    >
      ec.europa.eu/consumers/odr
    </a>
  );

  function renderBody(body: string) {
    return body.split("\n\n").map((paragraph, i) => (
      <p key={i} className="mt-2">
        {renderWithPlaceholders(paragraph, {
          EMAIL: emailLink,
          PRIVACY_LINK: privacyLink,
          COOKIE_LINK: cookieLink,
          ODR_LINK: odrLink,
          COMPANY: contactInfo.companyName,
          ADDRESS: contactInfo.legalAddress,
          VAT: contactInfo.vatNumber,
          PHONE: contactInfo.phone,
          SHIPPING_COST: SHIPPING_COST.toFixed(2).replace(".", ","),
          FREE_SHIPPING: String(FREE_SHIPPING_THRESHOLD),
        })}
      </p>
    ));
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-28 md:px-10">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-oro">MARÌ</p>
      <h1 className="mt-3 font-display text-4xl text-notte">{s.title}</h1>
      <p className="mt-2 text-sm text-testo/50">{s.lastUpdated}</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-testo/80">
        <section>
          <h2 className="font-display text-xl text-notte">{s.s1.heading}</h2>
          {renderBody(s.s1.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s2.heading}</h2>
          {renderBody(s.s2.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s3.heading}</h2>
          {renderBody(s.s3.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s4.heading}</h2>
          {renderBody(s.s4.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s5.heading}</h2>
          {renderBody(s.s5.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s6.heading}</h2>
          {renderBody(s.s6.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s7.heading}</h2>
          {renderBody(s.s7.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s8.heading}</h2>
          {renderBody(s.s8.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s9.heading}</h2>
          {renderBody(s.s9.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s10.heading}</h2>
          {renderBody(s.s10.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{s.s11.heading}</h2>
          {renderBody(s.s11.body)}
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
