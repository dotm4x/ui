import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  decrease: string
  increase: string
}

export const messages: Messages<Texts> = {
  ar: {
    decrease: 'إنقاص',
    increase: 'زيادة',
  },
  de: {
    decrease: 'Verringern',
    increase: 'Erhöhen',
  },
  en: {
    decrease: 'Decrease',
    increase: 'Increase',
  },
  es: {
    decrease: 'Disminuir',
    increase: 'Aumentar',
  },
  fr: {
    decrease: 'Diminuer',
    increase: 'Augmenter',
  },
  it: {
    decrease: 'Diminuisci',
    increase: 'Aumenta',
  },
  ja: {
    decrease: '減らす',
    increase: '増やす',
  },
  ko: {
    decrease: '감소',
    increase: '증가',
  },
  'pt-BR': {
    decrease: 'Diminuir',
    increase: 'Aumentar',
  },
  ru: {
    decrease: 'Уменьшить',
    increase: 'Увеличить',
  },
  'zh-CN': {
    decrease: '减少',
    increase: '增加',
  },
}
