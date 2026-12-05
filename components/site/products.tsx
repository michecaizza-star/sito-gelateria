"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { AddToCart } from "@/components/site/add-to-cart";
import { AskInfoLink } from "@/components/site/ask-info-link";
import { products, comingSoon, type Product } from "@/lib/site-content";
import { useLocale } from "@/lib/i18n/locale-context";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type ProductsDict = Dictionary["products"];

function ProductPanel({
  product,
  name,
  ingredient,
}: {
  product: Product;
  name: string;
  ingredient: string;
}) {
  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-avorio">
      <Image
        src={product.image}
        alt={name}
        fill
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Ingredient chip, appears near the product on hover */}
      <div className="absolute bottom-5 right-5 translate-y-2 rounded-full bg-avorio/95 px-4 py-2 text-xs font-medium text-notte opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {ingredient}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  dict,
  delay = 0,
}: {
  product: Product;
  dict: ProductsDict;
  delay?: number;
}) {
  const item = dict.items[product.slug];
  const groupLabel = product.group ? dict.groupLabels[product.group] ?? product.group : null;
  return (
    <Reveal
      delay={delay}
      className="border-b border-notte/10 pb-10 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
    >
      {groupLabel && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
          {groupLabel}
        </p>
      )}
      <ProductPanel product={product} name={item.name} ingredient={item.ingredient} />
      <h3 className="mt-4 font-display text-2xl italic text-notte">
        <Link href={`/prodotti/${product.slug}`} className="transition-colors hover:text-mari">
          {item.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-testo/70">{item.description}</p>

      <AddToCart product={product} />

      <div className="mt-3 flex flex-col items-start gap-2.5">
        <Link
          href={`/prodotti/${product.slug}`}
          className="group/link inline-flex items-center gap-1.5 font-sans text-sm font-medium text-notte transition-colors hover:text-mari"
        >
          {dict.discoverPrefix} {item.name}
          <span className="transition-transform group-hover/link:translate-x-1">→</span>
        </Link>
        <AskInfoLink productName={item.name} className="text-sm" />
      </div>
    </Reveal>
  );
}

function ProductRow({
  product,
  dict,
  index,
}: {
  product: Product;
  dict: ProductsDict;
  index: number;
}) {
  const item = dict.items[product.slug];
  const groupLabel = product.group ? dict.groupLabels[product.group] ?? product.group : null;
  const reversed = index % 2 === 1;
  return (
    <Reveal y={0} className="border-b border-notte/10 py-14 last:border-b-0">
      {/* L'etichetta di categoria precede sempre la foto: sia impilata
          su mobile, sia sopra l'intera riga a due colonne su desktop,
          indipendentemente dall'alternanza sinistra/destra. */}
      {groupLabel && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-oro">
          {groupLabel}
        </p>
      )}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}>
          <ProductPanel product={product} name={item.name} ingredient={item.ingredient} />
        </div>
        <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}>
          <h3 className="font-display text-3xl italic text-notte sm:text-4xl">
            <Link href={`/prodotti/${product.slug}`} className="transition-colors hover:text-mari">
              {item.name}
            </Link>
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-testo/70">
            {item.description}
          </p>
          <p className="mt-4 text-sm text-testo/50">
            {dict.ingredientPrefix}{" "}
            <span className="text-testo/80">{item.ingredient}</span>
          </p>

          <AddToCart product={product} />

          <div className="mt-4 flex flex-col items-start gap-3">
            <Link
              href={`/prodotti/${product.slug}`}
              className="group/link inline-flex items-center gap-1.5 font-sans text-base font-medium text-notte transition-colors hover:text-mari"
            >
              {dict.discoverPrefix} {item.name}
              <span className="transition-transform group-hover/link:translate-x-1">→</span>
            </Link>
            <AskInfoLink productName={item.name} className="text-base" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Products() {
  const { t } = useLocale();
  const dict = t.products;

  // Ordine di visualizzazione: Dolci tipici, poi Biscotti siciliani
  // (griglia compatta), poi Specialità Marì. Il valore di `group` resta
  // in italiano nei dati sorgente (è la chiave di filtro); l'etichetta
  // mostrata viene tradotta tramite dict.groupLabels.
  const dolciTipici = products.filter((p) => p.group === "Dolci tipici");
  const biscottiSiciliani = products.filter((p) => p.group === "Biscotti siciliani");
  const specialitaMari = products.filter((p) => p.group === "Specialità Marì");

  return (
    <section id="prodotti" className="bg-sabbia/30 py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={dict.eyebrow}
          title={dict.title}
          description={dict.description}
          uppercase
          className="mb-10"
        />

        <Reveal className="relative mb-14 aspect-[16/9] w-full overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
          <Image
            src="/images/hero-pasticceria.png"
            alt="Selezione di prodotti artigianali MARÌ"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-notte/60 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-6 right-6 font-display text-xl italic text-avorio sm:text-2xl">
            {dict.worldImageCaption}
          </p>
        </Reveal>

        {/* Dolci tipici — stessa griglia compatta dei Biscotti siciliani */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 border-t border-notte/10 pt-10 sm:grid-cols-3">
          {dolciTipici.map((product, i) => (
            <ProductCard key={product.slug} product={product} dict={dict} delay={i * 0.08} />
          ))}
        </div>

        {/* Biscotti siciliani */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 border-t border-notte/10 pt-10 sm:grid-cols-3">
          {biscottiSiciliani.map((product, i) => (
            <ProductCard key={product.slug} product={product} dict={dict} delay={i * 0.08} />
          ))}
        </div>

        {/* Specialità Marì */}
        <div className="border-t border-notte/10">
          {specialitaMari.map((product, i) => (
            <ProductRow key={product.slug} product={product} dict={dict} index={i} />
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-4 border-t border-notte/10 pt-10 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-testo/50">
            {dict.comingSoonLabel}
          </p>
          <p className="font-display text-xl italic text-notte sm:text-2xl">
            {comingSoon.join(" · ")}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
