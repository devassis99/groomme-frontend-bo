import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SelectOption } from "@/components/ui/Select";

/**
 * The language an invite link opens in — the tenant app's own language
 * codes. The link carries it as `?lang=`, so the shop signs up in that
 * language from the first screen, and Stripe's checkout page, receipts
 * and invoices follow (groomme-backend shared/locales.ts). A sales invite's
 * email and text are written in it too.
 *
 * "" sends no language: the tenant app goes by the visitor's own
 * browser, as every link did before links had one.
 */
export type LinkLanguage = "" | "en" | "pt-BR" | "es" | "fr" | "ar";

export const LINK_LANGUAGE_OPTIONS: SelectOption<LinkLanguage>[] = [
  { value: "", label: "Their browser's language" },
  { value: "en", label: "English" },
  { value: "pt-BR", label: "Portuguese (Brazil)" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "ar", label: "Arabic" },
];

const LABEL = Object.fromEntries(LINK_LANGUAGE_OPTIONS.map((o) => [o.value, o.label])) as Record<
  LinkLanguage,
  string
>;

/** "Portuguese (Brazil)" — for "Copied — this link opens in Portuguese (Brazil), …". Null for "" (no language). */
export function linkLanguageName(value: LinkLanguage): string | null {
  return value ? LABEL[value] : null;
}

/** What the API takes: a code, or null for "their browser's". */
export function toLocale(value: LinkLanguage): Exclude<LinkLanguage, ""> | null {
  return value || null;
}

interface LinkLanguageState {
  language: LinkLanguage;
  setLanguage: (language: LinkLanguage) => void;
}

/**
 * The last language picked, remembered on this device: whoever works
 * one region usually sends every link in the same language, so Copy,
 * Create Payment Link and Convert to shop all start from it.
 */
export const useLinkLanguage = create<LinkLanguageState>()(
  persist(
    (set) => ({
      language: "",
      setLanguage: (language) => set({ language }),
    }),
    { name: "bo-link-language" },
  ),
);
