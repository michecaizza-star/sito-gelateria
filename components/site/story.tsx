"use client";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { Logo } from "@/components/site/logo";
import { useLocale } from "@/lib/i18n/locale-context";
import { renderInlineMarkdown } from "@/lib/rich-text";

export function Story() {
  const { t } = useLocale();
  return (
    <section id="storia" className="relative overflow-hidden bg-avorio py-24 md:py-32">
      <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow={t.story.eyebrow}
            title={t.story.title}
            className="mb-8"
          />
          <Reveal delay={0.1} className="max-w-xl space-y-5 text-base leading-relaxed text-testo/75 sm:text-lg">
            {t.story.paragraphs.map((paragraph, i) => (
              <p key={i}>{renderInlineMarkdown(paragraph)}</p>
            ))}
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-20">
          <Reveal delay={0.15}>
            <div className="rounded-[2rem] bg-notte px-8 py-14 text-center text-avorio sm:px-10">
              <Logo size={96} invert className="mx-auto" />
              <p className="mt-8 font-display text-4xl italic leading-tight sm:text-5xl">
                {t.story.quote}
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.3em] text-oro">
                {t.story.quoteGloss}
              </p>
              <div className="mx-auto mt-8 h-px w-12 bg-avorio/20" />
              <p className="mt-8 text-sm leading-relaxed text-avorio/65">
                {t.story.quoteFooter}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
