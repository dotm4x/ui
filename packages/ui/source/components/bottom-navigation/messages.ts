import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  closeSearch: string
}

export const messages: Messages<Texts> = {
  ar: {
    closeSearch: 'إغلاق البحث',
  },
  de: {
    closeSearch: 'Suche schließen',
  },
  en: {
    closeSearch: 'Close search',
  },
  es: {
    closeSearch: 'Cerrar búsqueda',
  },
  fr: {
    closeSearch: 'Fermer la recherche',
  },
  it: {
    closeSearch: 'Chiudi ricerca',
  },
  ja: {
    closeSearch: '検索を閉じる',
  },
  ko: {
    closeSearch: '검색 닫기',
  },
  'pt-BR': {
    closeSearch: 'Fechar busca',
  },
  ru: {
    closeSearch: 'Закрыть поиск',
  },
  'zh-CN': {
    closeSearch: '关闭搜索',
  },
}
