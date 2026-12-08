import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  selectRange: string
  chooseRange: string
  clearRange: string
}

export const messages: Messages<Texts> = {
  ar: {
    selectRange: 'اختر فترة',
    chooseRange: 'اختيار الفترة',
    clearRange: 'مسح الفترة',
  },
  de: {
    selectRange: 'Zeitraum wählen',
    chooseRange: 'Zeitraum auswählen',
    clearRange: 'Zeitraum löschen',
  },
  en: {
    selectRange: 'Select a date range',
    chooseRange: 'Choose date range',
    clearRange: 'Clear date range',
  },
  es: {
    selectRange: 'Selecciona un periodo',
    chooseRange: 'Elegir periodo',
    clearRange: 'Borrar periodo',
  },
  fr: {
    selectRange: 'Sélectionner une période',
    chooseRange: 'Choisir la période',
    clearRange: 'Effacer la période',
  },
  it: {
    selectRange: 'Seleziona un periodo',
    chooseRange: 'Scegli periodo',
    clearRange: 'Cancella periodo',
  },
  ja: {
    selectRange: '期間を選択',
    chooseRange: '期間の選択',
    clearRange: '期間をクリア',
  },
  ko: {
    selectRange: '기간 선택',
    chooseRange: '기간 고르기',
    clearRange: '기간 지우기',
  },
  'pt-BR': {
    selectRange: 'Selecione um período',
    chooseRange: 'Escolher período',
    clearRange: 'Limpar período',
  },
  ru: {
    selectRange: 'Выберите период',
    chooseRange: 'Выбор периода',
    clearRange: 'Сбросить период',
  },
  'zh-CN': {
    selectRange: '选择日期范围',
    chooseRange: '日期范围选择',
    clearRange: '清除日期范围',
  },
}
