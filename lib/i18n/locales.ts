export type Locale = "it" | "en" | "es" | "fr";

export const DEFAULT_LOCALE: Locale = "it";

export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
];

export function isLocale(value: string | null): value is Locale {
  return value === "it" || value === "en" || value === "es" || value === "fr";
}
