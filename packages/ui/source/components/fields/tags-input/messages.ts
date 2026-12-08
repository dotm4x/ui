import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  remove: (name: string) => string
  added: (name: string) => string
  removed: (name: string) => string
  selectedAll: string
  removedAll: string
}

export const messages: Messages<Texts> = {
  ar: {
    remove: (name: string) => `إزالة ${name}`,
    added: (name: string) => `تمت إضافة ${name}`,
    removed: (name: string) => `تمت إزالة ${name}`,
    selectedAll: 'تم تحديد كل الوسوم',
    removedAll: 'تمت إزالة كل الوسوم',
  },
  de: {
    remove: (name: string) => `${name} entfernen`,
    added: (name: string) => `Hinzugefügt: ${name}`,
    removed: (name: string) => `Entfernt: ${name}`,
    selectedAll: 'Alle Tags ausgewählt',
    removedAll: 'Alle Tags entfernt',
  },
  en: {
    remove: (name: string) => `Remove ${name}`,
    added: (name: string) => `Added ${name}`,
    removed: (name: string) => `Removed ${name}`,
    selectedAll: 'Selected all tags',
    removedAll: 'Removed all tags',
  },
  es: {
    remove: (name: string) => `Quitar ${name}`,
    added: (name: string) => `Añadido: ${name}`,
    removed: (name: string) => `Eliminado: ${name}`,
    selectedAll: 'Todas las etiquetas seleccionadas',
    removedAll: 'Todas las etiquetas eliminadas',
  },
  fr: {
    remove: (name: string) => `Retirer ${name}`,
    added: (name: string) => `Ajouté : ${name}`,
    removed: (name: string) => `Retiré : ${name}`,
    selectedAll: 'Toutes les étiquettes sélectionnées',
    removedAll: 'Toutes les étiquettes retirées',
  },
  it: {
    remove: (name: string) => `Rimuovi ${name}`,
    added: (name: string) => `Aggiunto: ${name}`,
    removed: (name: string) => `Rimosso: ${name}`,
    selectedAll: 'Tutti i tag selezionati',
    removedAll: 'Tutti i tag rimossi',
  },
  ja: {
    remove: (name: string) => `${name}を削除`,
    added: (name: string) => `追加しました: ${name}`,
    removed: (name: string) => `削除しました: ${name}`,
    selectedAll: 'すべてのタグを選択しました',
    removedAll: 'すべてのタグを削除しました',
  },
  ko: {
    remove: (name: string) => `${name} 삭제`,
    added: (name: string) => `추가됨: ${name}`,
    removed: (name: string) => `삭제됨: ${name}`,
    selectedAll: '모든 태그 선택됨',
    removedAll: '모든 태그 삭제됨',
  },
  'pt-BR': {
    remove: (name: string) => `Remover ${name}`,
    added: (name: string) => `Adicionado: ${name}`,
    removed: (name: string) => `Removido: ${name}`,
    selectedAll: 'Todas as tags selecionadas',
    removedAll: 'Todas as tags removidas',
  },
  ru: {
    remove: (name: string) => `Удалить ${name}`,
    added: (name: string) => `Добавлено: ${name}`,
    removed: (name: string) => `Удалено: ${name}`,
    selectedAll: 'Выбраны все теги',
    removedAll: 'Все теги удалены',
  },
  'zh-CN': {
    remove: (name: string) => `移除 ${name}`,
    added: (name: string) => `已添加 ${name}`,
    removed: (name: string) => `已移除 ${name}`,
    selectedAll: '已选择所有标签',
    removedAll: '已移除所有标签',
  },
}
