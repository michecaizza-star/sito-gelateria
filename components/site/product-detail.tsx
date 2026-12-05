"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { AddToCart } from "@/components/site/add-to-cart";
import { AskInfoLink } from "@/components/site/ask-info-link";
import { ingredients, type Product } from "@/lib/site-content";
import { renderInlineMarkdown } from "@/lib/rich-text";
import { useLocale } from "@/lib/i18n/locale-context";

function findIngredientsForProduct(product: Product) {
  return ingredients.filter((i) =>
    i.usedIn
      ?.split(",")
      .map((name) => name.trim())
      .includes(product.name)
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const { t } = useLocale();
  const item = t.products.items[product.slug];
  const d = t.productDetail;

  const storyParagraphs = item.story.split("\n\n");
  const relatedIngredients = findIngredientsForProduct(product);

  return (
    <>
      <section className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
        <Image
          src={product.image}
          alt={item.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-notte/80 via-notte/15 to-transparent" />
        <Container className="absolute inset-x-0 bottom-8">
          <h1 className="font-display text-4xl italic text-avorio sm:text-6xl">
            {item.name}
          </h1>
        </Container>
      </section>

      <Container className="pt-14 md:pt-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-16 lg:col-span-7">
            <Reveal>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                {d.storyLabel}
              </p>
              <div className="space-y-4 text-base leading-relaxed text-testo/80">
                {storyParagraphs.map((paragraph, i) => (
                  <p key={i}>{renderInlineMarkdown(paragraph)}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                {d.processLabel}
              </p>
              {product.process ? (
                <div className="space-y-4 text-base leading-relaxed text-testo/80">
                  {product.process.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{renderInlineMarkdown(paragraph)}</p>
                  ))}
                </div>
              ) : (
                <p className="text-sm italic leading-relaxed text-testo/50">
                  {d.processPlaceholder}
                </p>
              )}
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                {d.ingredientsLabel}
              </p>
              <p className="text-base leading-relaxed text-testo/80">
                {t.products.ingredientPrefix}{" "}
                <strong className="font-medium text-notte">{item.ingredient}</strong>
              </p>
              {relatedIngredients.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {relatedIngredients.map((ingredient) => {
                    const ingredientT =
                      t.materiePrime.ingredients[
                        ingredient.slug as keyof typeof t.materiePrime.ingredients
                      ];
                    return (
                      <Link
                        key={ingredient.slug}
                        href="/#materie-prime"
                        className="group relative overflow-hidden rounded-2xl bg-sabbia/30"
                      >
                        <div className="relative aspect-square">
                          {ingredient.image ? (
                            <Image
                              src={ingredient.image}
                              alt={ingredientT.name}
                              fill
                              sizes="200px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-notte/5">
                              <span className="font-display text-lg italic text-notte/40">
                                {ingredientT.name}
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-notte/70 via-transparent to-transparent" />
                          <p className="absolute bottom-2.5 left-3 right-3 text-sm font-medium text-avorio">
                            {ingredientT.name}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={0.1}>
                <div className="rounded-[2rem] bg-sabbia/30 p-8">
                  <h2 className="font-display text-2xl italic text-notte">{item.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-testo/70">
                    {item.description}
                  </p>

                  <AddToCart product={product} />

                  <div className="mt-8 border-t border-notte/10 pt-6">
                    <p className="mb-3 text-sm text-testo/70">{d.questionsLabel}</p>
                    <AskInfoLink productName={item.name} className="text-base" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="mt-8">
                <div className="rounded-[2rem] border border-oro/30 bg-avorio p-8">
                  <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                    {d.nutritionLabel}
                  </p>
                  <p className="mb-4 text-sm text-testo/50">{d.nutritionSubtitle}</p>
                  <dl className="divide-y divide-notte/10 text-sm">
                    {[
                      [d.nutritionFields.energy, `${product.nutrition.energyKcal} kcal / ${product.nutrition.energyKj} kJ`],
                      [d.nutritionFields.fat, `${product.nutrition.fat} g`],
                      [d.nutritionFields.saturatedFat, `${product.nutrition.saturatedFat} g`],
                      [d.nutritionFields.carbs, `${product.nutrition.carbs} g`],
                      [d.nutritionFields.sugars, `${product.nutrition.sugars} g`],
                      [d.nutritionFields.fiber, `${product.nutrition.fiber} g`],
                      [d.nutritionFields.protein, `${product.nutrition.protein} g`],
                      [d.nutritionFields.salt, `${product.nutrition.salt} g`],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between py-2.5">
                        <dt className="text-testo/70">{label}</dt>
                        <dd className="font-medium text-notte">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 border-t border-notte/10 pt-6">
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                      {d.conservationLabel}
                    </p>
                    <p className="text-base leading-relaxed text-testo/80">{item.conservation}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
