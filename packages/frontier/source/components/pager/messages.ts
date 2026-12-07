import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  previous: string
  next: string
  pagination: string
}

export const messages: Messages<Texts> = {
  ar: {
    previous: 'السابق',
    next: 'التالي',
    pagination: 'ترقيم الصفحات',
  },
  de: {
    previous: 'Zurück',
    next: 'Weiter',
    pagination: 'Seitennavigation',
  },
  en: {
    previous: 'Previous',
    next: 'Next',
    pagination: 'Pagination',
  },
  es: {
    previous: 'Anterior',
    next: 'Siguiente',
    pagination: 'Paginación',
  },
  fr: {
    previous: 'Précédent',
    next: 'Suivant',
    pagination: 'Pagination',
  },
  it: {
    previous: 'Precedente',
    next: 'Successivo',
    pagination: 'Paginazione',
  },
  ja: {
    previous: '前へ',
    next: '次へ',
    pagination: 'ページ送り',
  },
  ko: {
    previous: '이전',
    next: '다음',
    pagination: '페이지 탐색',
  },
  'pt-BR': {
    previous: 'Anterior',
    next: 'Próximo',
    pagination: 'Paginação',
  },
  ru: {
    previous: 'Назад',
    next: 'Далее',
    pagination: 'Пагинация',
  },
  'zh-CN': {
    previous: '上一页',
    next: '下一页',
    pagination: '分页',
  },
}
