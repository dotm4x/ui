import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  showOptions: string
  clearSelection: string
}

export const messages: Messages<Texts> = {
  ar: {
    showOptions: 'عرض الخيارات',
    clearSelection: 'مسح التحديد',
  },
  de: {
    showOptions: 'Optionen anzeigen',
    clearSelection: 'Auswahl löschen',
  },
  en: {
    showOptions: 'Show options',
    clearSelection: 'Clear selection',
  },
  es: {
    showOptions: 'Mostrar opciones',
    clearSelection: 'Borrar selección',
  },
  fr: {
    showOptions: 'Afficher les options',
    clearSelection: 'Effacer la sélection',
  },
  it: {
    showOptions: 'Mostra opzioni',
    clearSelection: 'Cancella selezione',
  },
  ja: {
    showOptions: '候補を表示',
    clearSelection: '選択を解除',
  },
  ko: {
    showOptions: '옵션 보기',
    clearSelection: '선택 지우기',
  },
  'pt-BR': {
    showOptions: 'Mostrar opções',
    clearSelection: 'Limpar seleção',
  },
  ru: {
    showOptions: 'Показать варианты',
    clearSelection: 'Сбросить выбор',
  },
  'zh-CN': {
    showOptions: '显示选项',
    clearSelection: '清除选择',
  },
}
