import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  onThisPage: string
}

export const messages: Messages<Texts> = {
  ar: {
    onThisPage: 'في هذه الصفحة',
  },
  de: {
    onThisPage: 'Auf dieser Seite',
  },
  en: {
    onThisPage: 'On this page',
  },
  es: {
    onThisPage: 'En esta página',
  },
  fr: {
    onThisPage: 'Sur cette page',
  },
  it: {
    onThisPage: 'In questa pagina',
  },
  ja: {
    onThisPage: 'このページの内容',
  },
  ko: {
    onThisPage: '이 페이지에서',
  },
  'pt-BR': {
    onThisPage: 'Nesta página',
  },
  ru: {
    onThisPage: 'На этой странице',
  },
  'zh-CN': {
    onThisPage: '本页内容',
  },
}
