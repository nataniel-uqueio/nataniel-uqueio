export type TranslationKey = string;

export type TranslationValue =
  string | string[] | { [key: string]: TranslationValue };

export interface Translations {
  pt: TranslationValue;
  en: TranslationValue;
}
