"use client";

import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { useLocale } from "@/lib/i18n/locale-context";

export function Newsletter() {
  const { t } = useLocale();
  return (
    <section className="bg-sabbia/30 py-20">
      <Container className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-oro">
            {t.newsletter.label}
          </p>
          <h2 className="mt-3 font-display text-3xl italic text-notte sm:text-4xl">
            {t.newsletter.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-testo/70">
            {t.newsletter.subtitleInline}
          </p>

          <NewsletterForm />

          <p className="mt-4 text-xs text-testo/40">
            {t.newsletter.disclaimerInline}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
