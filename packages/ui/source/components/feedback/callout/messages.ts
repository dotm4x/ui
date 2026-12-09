import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  dismiss: string
}

export const messages: Messages<Texts> = {
  ar: {
    dismiss: 'تجاهل',
  },
  de: {
    dismiss: 'Ausblenden',
  },
  en: {
    dismiss: 'Dismiss',
  },
  es: {
    dismiss: 'Descartar',
  },
  fr: {
    dismiss: 'Ignorer',
  },
  it: {
    dismiss: 'Ignora',
  },
  ja: {
    dismiss: '閉じる',
  },
  ko: {
    dismiss: '닫기',
  },
  'pt-BR': {
    dismiss: 'Dispensar',
  },
  ru: {
    dismiss: 'Скрыть',
  },
  'zh-CN': {
    dismiss: '关闭',
  },
}
