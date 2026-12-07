import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  loading: string
}

export const messages: Messages<Texts> = {
  ar: {
    loading: 'جارٍ التحميل',
  },
  de: {
    loading: 'Wird geladen',
  },
  en: {
    loading: 'Loading',
  },
  es: {
    loading: 'Cargando',
  },
  fr: {
    loading: 'Chargement',
  },
  it: {
    loading: 'Caricamento',
  },
  ja: {
    loading: '読み込み中',
  },
  ko: {
    loading: '불러오는 중',
  },
  'pt-BR': {
    loading: 'Carregando',
  },
  ru: {
    loading: 'Загрузка',
  },
  'zh-CN': {
    loading: '加载中',
  },
}
