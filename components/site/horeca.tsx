"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { HORECA_EMAIL } from "@/lib/site-content";
import { useLocale } from "@/lib/i18n/locale-context";

type Status = "idle" | "sending" | "sent" | "error";

export function Horeca() {
  const { t } = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      _subject: "Nuova richiesta Horeca — sito MARÌ",
      "Nome e cognome": data.get("nome"),
      "Località": data.get("localita"),
      "Tipo di attività": data.get("attivita"),
      Messaggio: data.get("messaggio"),
    };

    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${HORECA_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="horeca" className="bg-avorio py-24 md:py-32">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={t.horeca.eyebrow}
            title={t.horeca.title}
            className="mb-8"
          />
          <Reveal delay={0.1} className="max-w-md space-y-5 text-base leading-relaxed text-testo/75">
            <p>
              <strong className="font-medium text-notte">{t.horeca.p1Strong}</strong>{" "}
              {t.horeca.p1Rest}
            </p>
            <p>{t.horeca.p2}</p>
            <p>
              {t.horeca.p3Pre}{" "}
              <strong className="font-medium text-notte">{t.horeca.p3Strong}</strong>
              {t.horeca.p3Rest}
            </p>
            <p>{t.horeca.p4}</p>
            <p>
              {t.horeca.p5Pre}{" "}
              <strong className="font-medium text-notte">{t.horeca.p5Strong}</strong>
            </p>
            <p className="font-display text-xl italic text-notte">{t.horeca.p6}</p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.15} className="rounded-[2rem] bg-sabbia/30 p-8 sm:p-10">
            {status === "sent" ? (
              <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
                <p className="font-display text-3xl italic text-notte">{t.horeca.thanksTitle}</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-testo/70">
                  {t.horeca.thanksBody}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-testo/60">
                      {t.horeca.formName}
                    </span>
                    <input
                      type="text"
                      name="nome"
                      required
                      className="mt-2 w-full border-b border-notte/20 bg-transparent py-2 text-notte outline-none transition-colors focus:border-oro"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-testo/60">
                      {t.horeca.formLocation}
                    </span>
                    <input
                      type="text"
                      name="localita"
                      required
                      className="mt-2 w-full border-b border-notte/20 bg-transparent py-2 text-notte outline-none transition-colors focus:border-oro"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-testo/60">
                      {t.horeca.formType}
                    </span>
                    <input
                      type="text"
                      name="attivita"
                      placeholder={t.horeca.formTypePlaceholder}
                      required
                      className="mt-2 w-full border-b border-notte/20 bg-transparent py-2 text-notte outline-none transition-colors placeholder:text-testo/30 focus:border-oro"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-testo/60">
                      {t.horeca.formMessage}
                    </span>
                    <textarea
                      name="messaggio"
                      required
                      rows={4}
                      className="mt-2 w-full resize-none border-b border-notte/20 bg-transparent py-2 text-notte outline-none transition-colors focus:border-oro"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2.5 rounded-full bg-notte px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-avorio transition-colors hover:bg-mari disabled:opacity-60"
                >
                  {status === "sending" ? t.horeca.submitSending : t.horeca.submitIdle}
                </button>

                {status === "error" && (
                  <p className="text-sm text-melograno">
                    {t.horeca.errorPre}{" "}
                    <a href={`mailto:${HORECA_EMAIL}`} className="underline">
                      {HORECA_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
