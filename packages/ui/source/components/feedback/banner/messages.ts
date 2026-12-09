import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  dismiss: string
  announcement: string
}

export const messages: Messages<Texts> = {
  ar: {
    dismiss: 'تجاهل',
    announcement: 'إعلان',
  },
  de: {
    dismiss: 'Ausblenden',
    announcement: 'Ankündigung',
  },
  en: {
    dismiss: 'Dismiss',
    announcement: 'Announcement',
  },
  es: {
    dismiss: 'Descartar',
    announcement: 'Anuncio',
  },
  fr: {
    dismiss: 'Ignorer',
    announcement: 'Annonce',
  },
  it: {
    dismiss: 'Ignora',
    announcement: 'Annuncio',
  },
  ja: {
    dismiss: '閉じる',
    announcement: 'お知らせ',
  },
  ko: {
    dismiss: '닫기',
    announcement: '공지',
  },
  'pt-BR': {
    dismiss: 'Dispensar',
    announcement: 'Aviso',
  },
  ru: {
    dismiss: 'Скрыть',
    announcement: 'Объявление',
  },
  'zh-CN': {
    dismiss: '关闭',
    announcement: '公告',
  },
}
