import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  noResults: string
  search: string
  commands: string
  palette: string
  open: string
}

export const messages: Messages<Texts> = {
  ar: {
    noResults: 'لا توجد نتائج',
    search: 'البحث في الأوامر',
    commands: 'الأوامر',
    palette: 'لوحة الأوامر',
    open: 'فتح',
  },
  de: {
    noResults: 'Keine Ergebnisse',
    search: 'Befehle suchen',
    commands: 'Befehle',
    palette: 'Befehlspalette',
    open: 'Öffnen',
  },
  en: {
    noResults: 'No results found',
    search: 'Search commands',
    commands: 'Commands',
    palette: 'Command palette',
    open: 'Open',
  },
  es: {
    noResults: 'Sin resultados',
    search: 'Buscar comandos',
    commands: 'Comandos',
    palette: 'Paleta de comandos',
    open: 'Abrir',
  },
  fr: {
    noResults: 'Aucun résultat',
    search: 'Rechercher une commande',
    commands: 'Commandes',
    palette: 'Palette de commandes',
    open: 'Ouvrir',
  },
  it: {
    noResults: 'Nessun risultato',
    search: 'Cerca comandi',
    commands: 'Comandi',
    palette: 'Tavolozza dei comandi',
    open: 'Apri',
  },
  ja: {
    noResults: '結果がありません',
    search: 'コマンドを検索',
    commands: 'コマンド',
    palette: 'コマンドパレット',
    open: '開く',
  },
  ko: {
    noResults: '결과 없음',
    search: '명령 검색',
    commands: '명령',
    palette: '명령 팔레트',
    open: '열기',
  },
  'pt-BR': {
    noResults: 'Nenhum resultado',
    search: 'Buscar comandos',
    commands: 'Comandos',
    palette: 'Paleta de comandos',
    open: 'Abrir',
  },
  ru: {
    noResults: 'Ничего не найдено',
    search: 'Поиск команд',
    commands: 'Команды',
    palette: 'Палитра команд',
    open: 'Открыть',
  },
  'zh-CN': {
    noResults: '未找到结果',
    search: '搜索命令',
    commands: '命令',
    palette: '命令面板',
    open: '打开',
  },
}
