"use client";

import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { Marquee } from "@/components/site/marquee";
import { useLocale } from "@/lib/i18n/locale-context";

export function Tastalu() {
  const { t } = useLocale();
  return (
    <section id="tastalu" className="overflow-hidden bg-avorio py-24 md:py-32">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-oro">
            {t.tastalu.eyebrow}
          </p>
          <h2 className="font-display text-6xl italic leading-none tracking-tight text-notte sm:text-8xl md:text-9xl">
            {t.tastalu.title}
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-12 max-w-2xl space-y-5 text-center text-base leading-relaxed text-testo/75 sm:text-lg">
          <p>{t.tastalu.p1}</p>
          <p>{t.tastalu.p2}</p>
          <p>{t.tastalu.p3}</p>
          <p className="pt-2 font-display text-xl italic text-notte sm:text-2xl">
            {t.tastalu.p4}
          </p>
        </Reveal>
      </Container>

      <Reveal delay={0.2} className="mt-16 border-y border-notte/10 py-6">
        <Marquee
          items={t.tastalu.marquee}
          textClassName="text-notte/15 text-3xl sm:text-5xl"
        />
      </Reveal>
    </section>
  );
}
