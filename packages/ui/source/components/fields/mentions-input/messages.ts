import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  suggestions: string
}

export const messages: Messages<Texts> = {
  ar: {
    suggestions: 'اقتراحات',
  },
  de: {
    suggestions: 'Vorschläge',
  },
  en: {
    suggestions: 'Suggestions',
  },
  es: {
    suggestions: 'Sugerencias',
  },
  fr: {
    suggestions: 'Suggestions',
  },
  it: {
    suggestions: 'Suggerimenti',
  },
  ja: {
    suggestions: '候補',
  },
  ko: {
    suggestions: '추천',
  },
  'pt-BR': {
    suggestions: 'Sugestões',
  },
  ru: {
    suggestions: 'Подсказки',
  },
  'zh-CN': {
    suggestions: '建议',
  },
}
