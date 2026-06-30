export type TranslationKey = string;

export interface TranslationValue {
  [key: string]: string | TranslationValue;
}

export interface Translations {
  pt: TranslationValue;
  en: TranslationValue;
}