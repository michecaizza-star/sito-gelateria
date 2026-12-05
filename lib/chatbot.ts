import {
  products,
  ingredients,
  contactInfo,
  waLink,
  NEWSLETTER_DISCOUNT_CODE,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COST,
  type Product,
  type Ingredient,
} from "@/lib/site-content";
import { getPrice, getVariants } from "@/lib/pricing";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export interface ChatLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatReply {
  text: string;
  links?: ChatLink[];
  suggestions?: string[];
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  return text.split(" ").filter(Boolean);
}

// Distanza di Levenshtein, per tollerare piccoli errori di battitura
// (es. "pistaccio" -> "pistacchio").
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

function fuzzyIncludesWord(tokens: string[], word: string): boolean {
  const maxDistance = word.length >= 7 ? 2 : word.length >= 4 ? 1 : 0;
  return tokens.some((t) => {
    if (t === word) return true;
    if (Math.abs(t.length - word.length) > maxDistance) return false;
    return levenshtein(t, word) <= maxDistance;
  });
}

function fmtPrice(value: number) {
  return value.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
}

function fill(template: string, replacements: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => replacements[key] ?? match);
}

interface Entry<T> {
  item: T;
  aliases: string[]; // parole/frasi normalizzate, dalla più che dalla meno specifica
}

// Le parole chiave di ricerca restano in italiano (compreso l'elenco alias
// sotto e le regex più in basso): il chatbot interpreta l'input scritto
// dall'utente, che nella pratica resterà prevalentemente in italiano,
// mentre le RISPOSTE del bot sono tradotte nella lingua scelta dal sito.
const PRODUCT_ALIASES: Record<string, string[]> = {
  "biscotti-regina": ["biscotti regina", "biscotto regina", "regina"],
  zuccotti: ["zuccotti", "zuccotto"],
  buccellati: ["buccellati", "buccellato"],
  "paste-di-mandorla": ["paste di mandorla", "pasta di mandorla", "paste mandorla"],
  "ciambelle-siciliane": ["ciambelle siciliane", "ciambelle", "ciambella"],
  "crostate-artigianali": ["crostate artigianali", "crostate", "crostata"],
  "sbriciolata-ricotta": ["sbriciolata alla ricotta", "sbriciolata"],
  "frutta-martorana": ["frutta martorana", "martorana"],
  croccante: ["croccante"],
};

const INGREDIENT_ALIASES: Record<string, string[]> = {
  miele: ["miele"],
  mandorle: ["mandorle", "mandorla", "mandorlato"],
  pistacchio: ["pistacchio", "pistacchi"],
  arance: ["arance", "arancia", "arancio"],
  limoni: ["limoni", "limone"],
  farina: ["farina", "grano"],
  zucchine: ["zucchine", "zucchina"],
  fichi: ["fichi", "fico"],
};

const productEntries: Entry<Product>[] = products.map((p) => ({
  item: p,
  aliases: PRODUCT_ALIASES[p.slug] ?? [normalize(p.name)],
}));

const ingredientEntries: Entry<Ingredient>[] = ingredients.map((i) => ({
  item: i,
  aliases: INGREDIENT_ALIASES[i.slug] ?? [normalize(i.name)],
}));

function findBestMatch<T>(text: string, tokens: string[], entries: Entry<T>[]): T | undefined {
  // 1. corrispondenza esatta di una frase/alias (multi-parola compresa)
  for (const entry of entries) {
    for (const alias of entry.aliases) {
      if (alias.includes(" ") ? text.includes(alias) : tokens.includes(alias)) {
        return entry.item;
      }
    }
  }
  // 2. corrispondenza tollerante (per errori di battitura) sulle singole parole
  for (const entry of entries) {
    for (const alias of entry.aliases) {
      if (alias.includes(" ")) continue;
      if (fuzzyIncludesWord(tokens, alias)) return entry.item;
    }
  }
  return undefined;
}

function findProductsByIngredient(ingredient: Ingredient): Product[] {
  const key = normalize(ingredient.name).replace(/[eoi]$/, "");
  return products.filter((p) => normalize(p.ingredient).includes(key));
}

function describeProduct(product: Product, dict: Dictionary): string {
  const c = dict.chatbot.describeProduct;
  const item = dict.products.items[product.slug];
  const variants = getVariants(product.slug);
  const price = getPrice(product.slug);
  const parts = [`${item.name} — ${item.description}`, `${c.ingredientPrefix}${item.ingredient}.`];
  if (variants?.sizes?.length) parts.push(`${c.sizesPrefix}${variants.sizes.join(", ")}.`);
  if (variants?.flavors?.length) parts.push(`${c.flavorsPrefix}${variants.flavors.join(", ")}.`);
  parts.push(price != null ? `${c.pricePrefix}${fmtPrice(price)}.` : c.priceUnknown);
  parts.push(`${c.conservationPrefix}${item.conservation}`);
  return parts.join("\n");
}

function describeIngredient(ingredient: Ingredient, dict: Dictionary): string {
  const c = dict.chatbot.describeIngredient;
  const item = dict.materiePrime.ingredients[ingredient.slug as keyof typeof dict.materiePrime.ingredients];
  const parts = [`${item.name} — ${item.origin}`, item.story];
  if (item.usedIn) parts.push(`${c.foundInPrefix}${item.usedIn}.`);
  const related = findProductsByIngredient(ingredient);
  if (related.length) {
    parts.push(`${c.featuredInPrefix}${related.map((p) => dict.products.items[p.slug].name).join(", ")}.`);
  }
  return parts.join("\n");
}

const GREETING_RE = /\b(ciao|salve|buongiorno|buonasera|buondi|hey|ehi|oi)\b/;
const THANKS_RE = /\b(grazie|perfetto|ok|va bene|top|ottimo|super|figo)\b/;
const CAPABILITIES_RE = /(chi sei|cosa sai fare|cosa puoi fare|come funzioni|sei un bot|sei un robot|sei un umano)/;
const PRODUCT_LIST_RE = /(che prodott|quali prodott|cosa vendete|catalogo|men[uù]|cosa avete|prodotti avete|cosa producete)/;
const INGREDIENT_LIST_RE = /(materie prime|che ingredient|quali ingredient|ingredienti usate|con cosa (li |vi )?fate)/;
const CONSERVATION_RE = /(conserv|dura(no)?|scadenz|si mantengono|shelf life|quanto (si )?tengono)/;
const SIZE_RE = /(grammatur|formato|formati|taglia|quanti grammi|\bpeso\b|quantita|misura|confezion)/;
const PRICE_RE = /(prezzo|prezzi|costa|costano|costo|quanto cost|spesa|euro)/;
const SHIPPING_RE = /(spedizion|consegna|spedite|arriva|tempi di consegna|quanto ci mette)/;
const ORDER_RE = /(ordin|comprare|acquist|carrello|pagare|pagamento|come si compra|voglio comprare|voglio ordinare)/;
const DISCOUNT_RE = /(sconto|coupon|codice|newsletter|promo)/;
const HOURS_RE = /(orari|apert|chius|quando aprite|che ore)/;
const LOCATION_RE = /(dove siete|indirizzo|negozio|dove si trova|come arrivo|dove siete situati)/;
const HORECA_RE = /(horeca|ristorante|bar\b|hotel|ingrosso|rivenditore|attivita|b2b)/;
const HUMAN_RE = /(parlare con|operatore|persona vera|umano|assistenza)/;

export function getChatbotReply(rawText: string, dict: Dictionary): ChatReply {
  const c = dict.chatbot;
  const text = normalize(rawText);
  const tokens = tokenize(text);

  const productListText = products.map((p) => `• ${dict.products.items[p.slug].name}`).join("\n");
  const ingredientListText = ingredients
    .map((i) => {
      const item = dict.materiePrime.ingredients[i.slug as keyof typeof dict.materiePrime.ingredients];
      return `• ${item.name} (${item.origin})`;
    })
    .join("\n");

  if (!text) {
    return { text: c.emptyText, suggestions: c.fallbackSuggestions };
  }

  if (CAPABILITIES_RE.test(text)) {
    return {
      text: c.capabilitiesText,
      links: [{ label: c.openWhatsAppLabel, href: waLink(), external: true }],
    };
  }

  if (GREETING_RE.test(text) && tokens.length < 6) {
    return { text: c.greetingText, suggestions: c.greetingSuggestions };
  }

  if (THANKS_RE.test(text) && tokens.length < 4) {
    return { text: c.thanksText };
  }

  const product = findBestMatch(text, tokens, productEntries);
  if (product) {
    return {
      text: describeProduct(product, dict),
      links: [{ label: `${c.discoverProductLabelPrefix}${dict.products.items[product.slug].name}`, href: `/prodotti/${product.slug}` }],
    };
  }

  const ingredient = findBestMatch(text, tokens, ingredientEntries);
  if (ingredient) {
    return {
      text: describeIngredient(ingredient, dict),
      links: [{ label: c.discoverIngredientsLabel, href: "/#materie-prime" }],
    };
  }

  if (PRODUCT_LIST_RE.test(text)) {
    return {
      text: `${c.productListIntro}\n${productListText}\n\n${c.productListOutro}`,
      links: [{ label: c.goToProductsLabel, href: "/#prodotti" }],
    };
  }

  if (INGREDIENT_LIST_RE.test(text)) {
    return {
      text: `${c.ingredientListIntro}\n${ingredientListText}`,
      links: [{ label: c.discoverIngredientsLabel, href: "/#materie-prime" }],
    };
  }

  if (CONSERVATION_RE.test(text)) {
    return {
      text: c.conservationText,
      suggestions: products.slice(0, 4).map((p) => `${c.conservationSuggestionPrefix}${dict.products.items[p.slug].name}${c.conservationSuggestionSuffix}`),
    };
  }

  if (SIZE_RE.test(text)) {
    return {
      text: c.sizeText,
      suggestions: products.slice(0, 4).map((p) => `${c.sizeSuggestionPrefix}${dict.products.items[p.slug].name}`),
    };
  }

  if (DISCOUNT_RE.test(text)) {
    return {
      text: fill(c.discountTemplate, { CODE: NEWSLETTER_DISCOUNT_CODE }),
      links: [{ label: c.subscribeNewsletterLabel, href: "/#top" }],
    };
  }

  if (SHIPPING_RE.test(text)) {
    return {
      text: fill(c.shippingTemplate, {
        THRESHOLD: fmtPrice(FREE_SHIPPING_THRESHOLD),
        COST: fmtPrice(SHIPPING_COST),
      }),
    };
  }

  if (PRICE_RE.test(text)) {
    return {
      text: c.priceText,
      links: [{ label: c.goToProductsLabel, href: "/#prodotti" }],
    };
  }

  if (ORDER_RE.test(text)) {
    return {
      text: c.orderText,
      links: [
        { label: c.goToProductsLabel, href: "/#prodotti" },
        { label: c.writeWhatsAppLabel, href: waLink(), external: true },
      ],
    };
  }

  if (HOURS_RE.test(text)) {
    return {
      text: `${c.hoursIntro}\n${dict.contact.openingHours.map((o) => `${o.day}: ${o.hours}`).join("\n")}`,
    };
  }

  if (LOCATION_RE.test(text)) {
    return {
      text: fill(c.locationTemplate, { ADDRESS: contactInfo.address }),
      links: [{ label: c.goToContactsLabel, href: "/#contatti" }],
    };
  }

  if (HORECA_RE.test(text)) {
    return {
      text: c.horecaText,
      links: [{ label: c.goToHorecaLabel, href: "/#horeca" }],
    };
  }

  if (HUMAN_RE.test(text)) {
    return {
      text: c.humanText,
      links: [{ label: c.openWhatsAppLabel, href: waLink(), external: true }],
    };
  }

  return {
    text: c.fallbackText,
    suggestions: c.fallbackSuggestions,
    links: [{ label: c.writeWhatsAppLabel, href: waLink(), external: true }],
  };
}
