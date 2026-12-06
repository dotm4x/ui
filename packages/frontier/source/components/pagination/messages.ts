import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  first: string
  previous: string
  next: string
  last: string
  pagination: string
  page: (page: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    first: 'الانتقال إلى الصفحة الأولى',
    previous: 'الانتقال إلى الصفحة السابقة',
    next: 'الانتقال إلى الصفحة التالية',
    last: 'الانتقال إلى الصفحة الأخيرة',
    pagination: 'ترقيم الصفحات',
    page: (page: number) => `الصفحة ${String(page)}`,
  },
  de: {
    first: 'Zur ersten Seite',
    previous: 'Zur vorherigen Seite',
    next: 'Zur nächsten Seite',
    last: 'Zur letzten Seite',
    pagination: 'Seitennavigation',
    page: (page: number) => `Seite ${String(page)}`,
  },
  en: {
    first: 'Go to first page',
    previous: 'Go to previous page',
    next: 'Go to next page',
    last: 'Go to last page',
    pagination: 'Pagination',
    page: (page: number) => `Page ${String(page)}`,
  },
  es: {
    first: 'Ir a la primera página',
    previous: 'Ir a la página anterior',
    next: 'Ir a la página siguiente',
    last: 'Ir a la última página',
    pagination: 'Paginación',
    page: (page: number) => `Página ${String(page)}`,
  },
  fr: {
    first: 'Aller à la première page',
    previous: 'Aller à la page précédente',
    next: 'Aller à la page suivante',
    last: 'Aller à la dernière page',
    pagination: 'Pagination',
    page: (page: number) => `Page ${String(page)}`,
  },
  it: {
    first: 'Vai alla prima pagina',
    previous: 'Vai alla pagina precedente',
    next: 'Vai alla pagina successiva',
    last: 'Vai all’ultima pagina',
    pagination: 'Paginazione',
    page: (page: number) => `Pagina ${String(page)}`,
  },
  ja: {
    first: '最初のページへ',
    previous: '前のページへ',
    next: '次のページへ',
    last: '最後のページへ',
    pagination: 'ページ送り',
    page: (page: number) => `${String(page)}ページ`,
  },
  ko: {
    first: '첫 페이지로',
    previous: '이전 페이지로',
    next: '다음 페이지로',
    last: '마지막 페이지로',
    pagination: '페이지 탐색',
    page: (page: number) => `${String(page)}페이지`,
  },
  'pt-BR': {
    first: 'Ir para a primeira página',
    previous: 'Ir para a página anterior',
    next: 'Ir para a próxima página',
    last: 'Ir para a última página',
    pagination: 'Paginação',
    page: (page: number) => `Página ${String(page)}`,
  },
  ru: {
    first: 'На первую страницу',
    previous: 'На предыдущую страницу',
    next: 'На следующую страницу',
    last: 'На последнюю страницу',
    pagination: 'Пагинация',
    page: (page: number) => `Страница ${String(page)}`,
  },
  'zh-CN': {
    first: '转到第一页',
    previous: '转到上一页',
    next: '转到下一页',
    last: '转到最后一页',
    pagination: '分页',
    page: (page: number) => `第 ${String(page)} 页`,
  },
}
