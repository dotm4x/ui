import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  title: string
  search: string
  empty: string
}

export const messages: Messages<Texts> = {
  ar: {
    title: 'اختصارات لوحة المفاتيح',
    search: 'البحث في الاختصارات',
    empty: 'لا يوجد اختصار مطابق.',
  },
  de: {
    title: 'Tastenkürzel',
    search: 'Tastenkürzel suchen',
    empty: 'Kein Tastenkürzel passt.',
  },
  en: {
    title: 'Keyboard shortcuts',
    search: 'Search shortcuts',
    empty: 'No shortcut matches.',
  },
  es: {
    title: 'Atajos de teclado',
    search: 'Buscar atajos',
    empty: 'Ningún atajo coincide.',
  },
  fr: {
    title: 'Raccourcis clavier',
    search: 'Rechercher un raccourci',
    empty: 'Aucun raccourci ne correspond.',
  },
  it: {
    title: 'Scorciatoie da tastiera',
    search: 'Cerca scorciatoie',
    empty: 'Nessuna scorciatoia corrisponde.',
  },
  ja: {
    title: 'キーボードショートカット',
    search: 'ショートカットを検索',
    empty: '一致するショートカットはありません。',
  },
  ko: {
    title: '키보드 단축키',
    search: '단축키 검색',
    empty: '일치하는 단축키가 없습니다.',
  },
  'pt-BR': {
    title: 'Atalhos de teclado',
    search: 'Buscar atalhos',
    empty: 'Nenhum atalho corresponde.',
  },
  ru: {
    title: 'Сочетания клавиш',
    search: 'Поиск сочетаний',
    empty: 'Ничего не найдено.',
  },
  'zh-CN': {
    title: '键盘快捷键',
    search: '搜索快捷键',
    empty: '没有匹配的快捷键。',
  },
}
