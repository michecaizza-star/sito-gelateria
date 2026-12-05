"use client";

import Image from "next/image";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { useLocale } from "@/lib/i18n/locale-context";

export function SoloSicilia() {
  const { t } = useLocale();
  return (
    <section
      id="solo-sicilia"
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-notte text-avorio"
    >
      <Image
        src="/images/campobello-fontana.jpg"
        alt="Fontana monumentale, Campobello di Licata"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,47,82,0.88)_0%,rgba(10,47,82,0.6)_45%,rgba(10,47,82,0.9)_100%)]" />
      <div className="pattern-agrumi pointer-events-none absolute inset-0 opacity-[0.12]" />

      <Container className="relative py-24 text-center">
        <Reveal>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-oro">
            {t.soloSicilia.eyebrow}
          </p>
          <h2 className="font-display text-6xl italic leading-none tracking-tight sm:text-8xl md:text-9xl">
            {t.soloSicilia.title}
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-10 max-w-xl space-y-4 text-base leading-relaxed text-avorio/80 sm:text-lg">
          <p>{t.soloSicilia.p1}</p>
          <p>{t.soloSicilia.p2}</p>
          <p>{t.soloSicilia.p3}</p>
        </Reveal>
      </Container>
    </section>
  );
}
