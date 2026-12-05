import it from "./it";
import en from "./en";
import es from "./es";
import fr from "./fr";
import type { Locale } from "../locales";

export const dictionaries = { it, en, es, fr } satisfies Record<Locale, typeof it>;
export type { Dictionary } from "./it";
