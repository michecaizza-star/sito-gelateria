"use client";

import Link from "next/link";
import { contactInfo } from "@/lib/site-content";
import { useLocale } from "@/lib/i18n/locale-context";
import { renderWithPlaceholders } from "@/lib/rich-text";

// TODO: testo predisposto come base standard di informativa privacy per un
// e-commerce alimentare italiano B2C ai sensi del Regolamento (UE) 2016/679
// (GDPR); far verificare/validare da un legale prima della pubblicazione
// definitiva. Manca ancora il telefono aziendale reale (vedi TODO su
// contactInfo in lib/site-content.ts). Il sito è statico (GitHub Pages,
// nessun server né database proprio): i dati raccolti nei moduli
// transitano solo verso i fornitori terzi elencati alla sezione 4.
// Le traduzioni EN/ES/FR descrivono lo stesso trattamento dati previsto
// dalla legge italiana (GDPR), che resta la normativa di riferimento
// indipendentemente dalla lingua in cui l'utente legge la pagina.
export default function PrivacyPage() {
  const { t } = useLocale();
  const p = t.legal.privacy;

  const emailLink = (
    <a href={`mailto:${contactInfo.email}`} className="underline decoration-oro underline-offset-4">
      {contactInfo.email}
    </a>
  );
  const cookieLink = (
    <Link href="/cookie" className="underline decoration-oro underline-offset-4">
      {t.legal.cookiePolicyLabel}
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
  const garanteLink = (
    <a
      href="https://www.garanteprivacy.it"
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-oro underline-offset-4"
    >
      www.garanteprivacy.it
    </a>
  );

  function renderBody(body: string) {
    return body.split("\n\n").map((paragraph, i) => (
      <p key={i} className="mt-2">
        {renderWithPlaceholders(paragraph, {
          EMAIL: emailLink,
          COOKIE_LINK: cookieLink,
          PAYPAL_LINK: paypalLink,
          GARANTE_LINK: garanteLink,
          COMPANY: contactInfo.companyName,
          ADDRESS: contactInfo.legalAddress,
          VAT: contactInfo.vatNumber,
        })}
      </p>
    ));
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-28 md:px-10">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-oro">MARÌ</p>
      <h1 className="mt-3 font-display text-4xl text-notte">{p.title}</h1>
      <p className="mt-2 text-sm text-testo/50">{p.lastUpdated}</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-testo/80">
        <section>
          <h2 className="font-display text-xl text-notte">{p.s1.heading}</h2>
          {renderBody(p.s1.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s2.heading}</h2>
          {renderBody(p.s2.intro)}
          <ul className="mt-3 list-disc space-y-3 pl-5">
            {p.s2.items.map((item) => (
              <li key={item.term}>
                <strong className="font-medium text-notte">{item.term}</strong> —{" "}
                {item.body}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s3.heading}</h2>
          {renderBody(p.s3.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s4.heading}</h2>
          {renderBody(p.s4.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s5.heading}</h2>
          {renderBody(p.s5.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s6.heading}</h2>
          {renderBody(p.s6.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s7.heading}</h2>
          {renderBody(p.s7.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s8.heading}</h2>
          {renderBody(p.s8.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s9.heading}</h2>
          {renderBody(p.s9.body)}
        </section>

        <section>
          <h2 className="font-display text-xl text-notte">{p.s10.heading}</h2>
          {renderBody(p.s10.body)}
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
