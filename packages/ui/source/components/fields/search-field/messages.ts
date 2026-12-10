import type { Messages } from '../../internal/i18n/messages.js'

export interface SearchFieldTexts {
  clear: string
  search: string
}

export const messages: Messages<SearchFieldTexts> = {
  ar: { clear: 'مسح البحث', search: 'بحث' },
  de: { clear: 'Suche leeren', search: 'Suchen' },
  en: { clear: 'Clear search', search: 'Search' },
  es: { clear: 'Borrar búsqueda', search: 'Buscar' },
  fr: { clear: 'Effacer la recherche', search: 'Rechercher' },
  it: { clear: 'Cancella la ricerca', search: 'Cerca' },
  ja: { clear: '検索をクリア', search: '検索' },
  ko: { clear: '검색 지우기', search: '검색' },
  'pt-BR': { clear: 'Limpar busca', search: 'Buscar' },
  ru: { clear: 'Очистить поиск', search: 'Поиск' },
  'zh-CN': { clear: '清除搜索', search: '搜索' },
}
