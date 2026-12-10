import type { Messages } from '../../internal/i18n/messages.js'

export interface SelectTexts {
  search: string
}

export const messages: Messages<SelectTexts> = {
  ar: { search: 'البحث في الخيارات' },
  de: { search: 'Optionen suchen' },
  en: { search: 'Search options' },
  es: { search: 'Buscar opciones' },
  fr: { search: 'Rechercher une option' },
  it: { search: 'Cerca opzioni' },
  ja: { search: '選択肢を検索' },
  ko: { search: '옵션 검색' },
  'pt-BR': { search: 'Buscar opções' },
  ru: { search: 'Поиск вариантов' },
  'zh-CN': { search: '搜索选项' },
}
