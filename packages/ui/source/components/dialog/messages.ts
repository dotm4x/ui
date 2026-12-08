import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  close: string
}

export const messages: Messages<Texts> = {
  ar: {
    close: 'إغلاق مربع الحوار',
  },
  de: {
    close: 'Dialog schließen',
  },
  en: {
    close: 'Close dialog',
  },
  es: {
    close: 'Cerrar diálogo',
  },
  fr: {
    close: 'Fermer la boîte de dialogue',
  },
  it: {
    close: 'Chiudi finestra',
  },
  ja: {
    close: 'ダイアログを閉じる',
  },
  ko: {
    close: '대화 상자 닫기',
  },
  'pt-BR': {
    close: 'Fechar diálogo',
  },
  ru: {
    close: 'Закрыть окно',
  },
  'zh-CN': {
    close: '关闭对话框',
  },
}
