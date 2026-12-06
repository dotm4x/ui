import { useMemo } from 'react'

import { useLocale } from './context.js'

/** The languages the components are translated to. */
export type Language =
  'ar' | 'de' | 'en' | 'es' | 'fr' | 'it' | 'ja' | 'ko' | 'pt-BR' | 'ru' | 'zh-CN'

/** The texts of one component. The type asks for every language to have every text. */
export type Messages<TTexts> = {
  [TLanguage in Language]: TTexts
}

const languages: { [key: string]: Language | undefined } = {
  ar: 'ar',
  de: 'de',
  en: 'en',
  es: 'es',
  fr: 'fr',
  it: 'it',
  ja: 'ja',
  ko: 'ko',
  pt: 'pt-BR',
  ru: 'ru',
  zh: 'zh-CN',
}

/** The translation that serves a locale, such as `es` for `es-MX`. English serves the rest. */
export function languageOf(locale: string | undefined): Language {
  const [language = '', ...rest] = (locale ?? '').toLowerCase().split('-')

  // Traditional Chinese is written differently, and there is no translation for it yet.
  if (language === 'zh' && rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part))) {
    return 'en'
  }

  return languages[language] ?? 'en'
}

/** The texts of a component in the language of the page, with `overrides` on top. */
export function useMessages<TTexts extends object>(
  messages: Messages<TTexts>,
  overrides?: { [TKey in keyof TTexts]?: TTexts[TKey] | undefined },
): TTexts {
  const language = languageOf(useLocale())

  return useMemo(() => {
    const texts = { ...messages[language] }

    for (const [key, value] of Object.entries(overrides ?? {})) {
      if (value !== undefined) {
        Object.assign(texts, { [key]: value })
      }
    }

    return texts
  }, [language, messages, overrides])
}

/** A count with its word, in the form the language uses for that number. */
export function plural(
  language: Language,
  count: number,
  forms: { [TForm in Intl.LDMLPluralRule]?: string } & { other: string },
): string {
  const form = new Intl.PluralRules(language).select(count)

  return (forms[form] ?? forms.other).replace('#', String(count))
}
