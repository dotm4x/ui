import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  credit: string
  endingIn: (digits: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    credit: 'ائتمان',
    endingIn: (digits: string) => `بطاقة تنتهي بـ ${digits}`,
  },
  de: {
    credit: 'Kreditkarte',
    endingIn: (digits: string) => `Karte mit Endziffern ${digits}`,
  },
  en: {
    credit: 'Credit',
    endingIn: (digits: string) => `Card number ending in ${digits}`,
  },
  es: {
    credit: 'Crédito',
    endingIn: (digits: string) => `Tarjeta terminada en ${digits}`,
  },
  fr: {
    credit: 'Crédit',
    endingIn: (digits: string) => `Carte se terminant par ${digits}`,
  },
  it: {
    credit: 'Credito',
    endingIn: (digits: string) => `Carta che termina con ${digits}`,
  },
  ja: {
    credit: 'クレジット',
    endingIn: (digits: string) => `末尾${digits}のカード`,
  },
  ko: {
    credit: '신용',
    endingIn: (digits: string) => `${digits}(으)로 끝나는 카드`,
  },
  'pt-BR': {
    credit: 'Crédito',
    endingIn: (digits: string) => `Cartão com final ${digits}`,
  },
  ru: {
    credit: 'Кредитная',
    endingIn: (digits: string) => `Карта с номером на ${digits}`,
  },
  'zh-CN': {
    credit: '信用卡',
    endingIn: (digits: string) => `尾号 ${digits} 的卡`,
  },
}
