import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  previousMonth: string
  nextMonth: string
}

export const messages: Messages<Texts> = {
  ar: {
    previousMonth: 'الشهر السابق',
    nextMonth: 'الشهر التالي',
  },
  de: {
    previousMonth: 'Voriger Monat',
    nextMonth: 'Nächster Monat',
  },
  en: {
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
  },
  es: {
    previousMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
  },
  fr: {
    previousMonth: 'Mois précédent',
    nextMonth: 'Mois suivant',
  },
  it: {
    previousMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
  },
  ja: {
    previousMonth: '前の月',
    nextMonth: '次の月',
  },
  ko: {
    previousMonth: '이전 달',
    nextMonth: '다음 달',
  },
  'pt-BR': {
    previousMonth: 'Mês anterior',
    nextMonth: 'Próximo mês',
  },
  ru: {
    previousMonth: 'Предыдущий месяц',
    nextMonth: 'Следующий месяц',
  },
  'zh-CN': {
    previousMonth: '上个月',
    nextMonth: '下个月',
  },
}
