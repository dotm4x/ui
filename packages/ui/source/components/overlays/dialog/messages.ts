import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  back: string
  close: string
}

export const messages: Messages<Texts> = {
  ar: {
    back: 'رجوع',
    close: 'إغلاق مربع الحوار',
  },
  de: {
    back: 'Zurück',
    close: 'Dialog schließen',
  },
  en: {
    back: 'Back',
    close: 'Close dialog',
  },
  es: {
    back: 'Atrás',
    close: 'Cerrar diálogo',
  },
  fr: {
    back: 'Retour',
    close: 'Fermer la boîte de dialogue',
  },
  it: {
    back: 'Indietro',
    close: 'Chiudi finestra',
  },
  ja: {
    back: '戻る',
    close: 'ダイアログを閉じる',
  },
  ko: {
    back: '뒤로',
    close: '대화 상자 닫기',
  },
  'pt-BR': {
    back: 'Voltar',
    close: 'Fechar diálogo',
  },
  ru: {
    back: 'Назад',
    close: 'Закрыть окно',
  },
  'zh-CN': {
    back: '返回',
    close: '关闭对话框',
  },
}
