import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  completed: string
}

export const messages: Messages<Texts> = {
  ar: {
    completed: 'مكتمل',
  },
  de: {
    completed: 'Abgeschlossen',
  },
  en: {
    completed: 'Completed',
  },
  es: {
    completed: 'Completado',
  },
  fr: {
    completed: 'Terminé',
  },
  it: {
    completed: 'Completato',
  },
  ja: {
    completed: '完了',
  },
  ko: {
    completed: '완료',
  },
  'pt-BR': {
    completed: 'Concluído',
  },
  ru: {
    completed: 'Завершено',
  },
  'zh-CN': {
    completed: '已完成',
  },
}
