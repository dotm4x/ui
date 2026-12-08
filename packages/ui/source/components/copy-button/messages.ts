import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  copy: string
  copied: string
}

export const messages: Messages<Texts> = {
  ar: {
    copy: 'نسخ',
    copied: 'تم النسخ',
  },
  de: {
    copy: 'Kopieren',
    copied: 'Kopiert',
  },
  en: {
    copy: 'Copy',
    copied: 'Copied',
  },
  es: {
    copy: 'Copiar',
    copied: 'Copiado',
  },
  fr: {
    copy: 'Copier',
    copied: 'Copié',
  },
  it: {
    copy: 'Copia',
    copied: 'Copiato',
  },
  ja: {
    copy: 'コピー',
    copied: 'コピーしました',
  },
  ko: {
    copy: '복사',
    copied: '복사됨',
  },
  'pt-BR': {
    copy: 'Copiar',
    copied: 'Copiado',
  },
  ru: {
    copy: 'Копировать',
    copied: 'Скопировано',
  },
  'zh-CN': {
    copy: '复制',
    copied: '已复制',
  },
}
