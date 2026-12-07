import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  noResults: string
  search: string
  commands: string
  palette: string
}

export const messages: Messages<Texts> = {
  ar: {
    noResults: 'لا توجد نتائج',
    search: 'البحث في الأوامر',
    commands: 'الأوامر',
    palette: 'لوحة الأوامر',
  },
  de: {
    noResults: 'Keine Ergebnisse',
    search: 'Befehle suchen',
    commands: 'Befehle',
    palette: 'Befehlspalette',
  },
  en: {
    noResults: 'No results found',
    search: 'Search commands',
    commands: 'Commands',
    palette: 'Command palette',
  },
  es: {
    noResults: 'Sin resultados',
    search: 'Buscar comandos',
    commands: 'Comandos',
    palette: 'Paleta de comandos',
  },
  fr: {
    noResults: 'Aucun résultat',
    search: 'Rechercher une commande',
    commands: 'Commandes',
    palette: 'Palette de commandes',
  },
  it: {
    noResults: 'Nessun risultato',
    search: 'Cerca comandi',
    commands: 'Comandi',
    palette: 'Tavolozza dei comandi',
  },
  ja: {
    noResults: '結果がありません',
    search: 'コマンドを検索',
    commands: 'コマンド',
    palette: 'コマンドパレット',
  },
  ko: {
    noResults: '결과 없음',
    search: '명령 검색',
    commands: '명령',
    palette: '명령 팔레트',
  },
  'pt-BR': {
    noResults: 'Nenhum resultado',
    search: 'Buscar comandos',
    commands: 'Comandos',
    palette: 'Paleta de comandos',
  },
  ru: {
    noResults: 'Ничего не найдено',
    search: 'Поиск команд',
    commands: 'Команды',
    palette: 'Палитра команд',
  },
  'zh-CN': {
    noResults: '未找到结果',
    search: '搜索命令',
    commands: '命令',
    palette: '命令面板',
  },
}
