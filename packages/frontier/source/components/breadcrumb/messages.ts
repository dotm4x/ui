import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  breadcrumb: string
  showHidden: string
}

export const messages: Messages<Texts> = {
  ar: {
    breadcrumb: 'مسار التنقل',
    showHidden: 'إظهار العناصر المخفية',
  },
  de: {
    breadcrumb: 'Brotkrumennavigation',
    showHidden: 'Ausgeblendete Ebenen anzeigen',
  },
  en: {
    breadcrumb: 'Breadcrumb',
    showHidden: 'Show hidden breadcrumb items',
  },
  es: {
    breadcrumb: 'Ruta de navegación',
    showHidden: 'Mostrar niveles ocultos',
  },
  fr: {
    breadcrumb: 'Fil d’Ariane',
    showHidden: 'Afficher les niveaux masqués',
  },
  it: {
    breadcrumb: 'Percorso',
    showHidden: 'Mostra livelli nascosti',
  },
  ja: {
    breadcrumb: 'パンくずリスト',
    showHidden: '省略された項目を表示',
  },
  ko: {
    breadcrumb: '탐색 경로',
    showHidden: '숨겨진 항목 보기',
  },
  'pt-BR': {
    breadcrumb: 'Trilha de navegação',
    showHidden: 'Mostrar itens ocultos',
  },
  ru: {
    breadcrumb: 'Навигационная цепочка',
    showHidden: 'Показать скрытые разделы',
  },
  'zh-CN': {
    breadcrumb: '面包屑导航',
    showHidden: '显示隐藏的层级',
  },
}
