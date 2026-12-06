import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  selectDate: string
  chooseDate: string
}

export const messages: Messages<Texts> = {
  ar: {
    selectDate: 'اختر تاريخًا',
    chooseDate: 'اختيار التاريخ',
  },
  de: {
    selectDate: 'Datum wählen',
    chooseDate: 'Datum auswählen',
  },
  en: {
    selectDate: 'Select a date',
    chooseDate: 'Choose date',
  },
  es: {
    selectDate: 'Selecciona una fecha',
    chooseDate: 'Elegir fecha',
  },
  fr: {
    selectDate: 'Sélectionner une date',
    chooseDate: 'Choisir la date',
  },
  it: {
    selectDate: 'Seleziona una data',
    chooseDate: 'Scegli data',
  },
  ja: {
    selectDate: '日付を選択',
    chooseDate: '日付の選択',
  },
  ko: {
    selectDate: '날짜 선택',
    chooseDate: '날짜 고르기',
  },
  'pt-BR': {
    selectDate: 'Selecione uma data',
    chooseDate: 'Escolher data',
  },
  ru: {
    selectDate: 'Выберите дату',
    chooseDate: 'Выбор даты',
  },
  'zh-CN': {
    selectDate: '选择日期',
    chooseDate: '日期选择',
  },
}
