import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  selectTime: string
  chooseTime: string
  hour: string
  minute: string
}

export const messages: Messages<Texts> = {
  ar: {
    selectTime: 'اختر وقتًا',
    chooseTime: 'اختيار الوقت',
    hour: 'الساعة',
    minute: 'الدقيقة',
  },
  de: {
    selectTime: 'Uhrzeit wählen',
    chooseTime: 'Uhrzeit auswählen',
    hour: 'Stunde',
    minute: 'Minute',
  },
  en: {
    selectTime: 'Select a time',
    chooseTime: 'Choose time',
    hour: 'Hour',
    minute: 'Minute',
  },
  es: {
    selectTime: 'Selecciona una hora',
    chooseTime: 'Elegir hora',
    hour: 'Hora',
    minute: 'Minuto',
  },
  fr: {
    selectTime: 'Sélectionner une heure',
    chooseTime: 'Choisir l’heure',
    hour: 'Heure',
    minute: 'Minute',
  },
  it: {
    selectTime: 'Seleziona un orario',
    chooseTime: 'Scegli orario',
    hour: 'Ora',
    minute: 'Minuto',
  },
  ja: {
    selectTime: '時刻を選択',
    chooseTime: '時刻の選択',
    hour: '時',
    minute: '分',
  },
  ko: {
    selectTime: '시간 선택',
    chooseTime: '시간 고르기',
    hour: '시',
    minute: '분',
  },
  'pt-BR': {
    selectTime: 'Selecione um horário',
    chooseTime: 'Escolher horário',
    hour: 'Hora',
    minute: 'Minuto',
  },
  ru: {
    selectTime: 'Выберите время',
    chooseTime: 'Выбор времени',
    hour: 'Часы',
    minute: 'Минуты',
  },
  'zh-CN': {
    selectTime: '选择时间',
    chooseTime: '时间选择',
    hour: '时',
    minute: '分',
  },
}
