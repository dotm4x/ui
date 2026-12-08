import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  sidebar: string
  open: string
  close: string
  expand: string
  collapse: string
  toggle: string
}

export const messages: Messages<Texts> = {
  ar: {
    sidebar: 'الشريط الجانبي',
    open: 'فتح الشريط الجانبي',
    close: 'إغلاق الشريط الجانبي',
    expand: 'توسيع الشريط الجانبي',
    collapse: 'طي الشريط الجانبي',
    toggle: 'تبديل الشريط الجانبي',
  },
  de: {
    sidebar: 'Seitenleiste',
    open: 'Seitenleiste öffnen',
    close: 'Seitenleiste schließen',
    expand: 'Seitenleiste ausklappen',
    collapse: 'Seitenleiste einklappen',
    toggle: 'Seitenleiste umschalten',
  },
  en: {
    sidebar: 'Sidebar',
    open: 'Open sidebar',
    close: 'Close sidebar',
    expand: 'Expand sidebar',
    collapse: 'Collapse sidebar',
    toggle: 'Toggle sidebar',
  },
  es: {
    sidebar: 'Barra lateral',
    open: 'Abrir barra lateral',
    close: 'Cerrar barra lateral',
    expand: 'Expandir barra lateral',
    collapse: 'Contraer barra lateral',
    toggle: 'Mostrar u ocultar barra lateral',
  },
  fr: {
    sidebar: 'Barre latérale',
    open: 'Ouvrir la barre latérale',
    close: 'Fermer la barre latérale',
    expand: 'Déployer la barre latérale',
    collapse: 'Réduire la barre latérale',
    toggle: 'Afficher ou masquer la barre latérale',
  },
  it: {
    sidebar: 'Barra laterale',
    open: 'Apri barra laterale',
    close: 'Chiudi barra laterale',
    expand: 'Espandi barra laterale',
    collapse: 'Comprimi barra laterale',
    toggle: 'Mostra o nascondi barra laterale',
  },
  ja: {
    sidebar: 'サイドバー',
    open: 'サイドバーを開く',
    close: 'サイドバーを閉じる',
    expand: 'サイドバーを展開',
    collapse: 'サイドバーを折りたたむ',
    toggle: 'サイドバーの切り替え',
  },
  ko: {
    sidebar: '사이드바',
    open: '사이드바 열기',
    close: '사이드바 닫기',
    expand: '사이드바 펼치기',
    collapse: '사이드바 접기',
    toggle: '사이드바 전환',
  },
  'pt-BR': {
    sidebar: 'Barra lateral',
    open: 'Abrir barra lateral',
    close: 'Fechar barra lateral',
    expand: 'Expandir barra lateral',
    collapse: 'Recolher barra lateral',
    toggle: 'Alternar barra lateral',
  },
  ru: {
    sidebar: 'Боковая панель',
    open: 'Открыть панель',
    close: 'Закрыть панель',
    expand: 'Развернуть панель',
    collapse: 'Свернуть панель',
    toggle: 'Переключить панель',
  },
  'zh-CN': {
    sidebar: '侧边栏',
    open: '打开侧边栏',
    close: '关闭侧边栏',
    expand: '展开侧边栏',
    collapse: '收起侧边栏',
    toggle: '切换侧边栏',
  },
}
