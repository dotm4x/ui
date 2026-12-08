import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  chooseColor: string
  color: string
  swatches: string
}

export const messages: Messages<Texts> = {
  ar: {
    chooseColor: 'اختر لونًا',
    color: 'اللون',
    swatches: 'عينات الألوان',
  },
  de: {
    chooseColor: 'Farbe wählen',
    color: 'Farbe',
    swatches: 'Farbfelder',
  },
  en: {
    chooseColor: 'Choose a color',
    color: 'Color',
    swatches: 'Swatches',
  },
  es: {
    chooseColor: 'Elige un color',
    color: 'Color',
    swatches: 'Muestras',
  },
  fr: {
    chooseColor: 'Choisir une couleur',
    color: 'Couleur',
    swatches: 'Nuancier',
  },
  it: {
    chooseColor: 'Scegli un colore',
    color: 'Colore',
    swatches: 'Campioni',
  },
  ja: {
    chooseColor: '色を選択',
    color: '色',
    swatches: 'スウォッチ',
  },
  ko: {
    chooseColor: '색상 선택',
    color: '색상',
    swatches: '색상 견본',
  },
  'pt-BR': {
    chooseColor: 'Escolha uma cor',
    color: 'Cor',
    swatches: 'Amostras',
  },
  ru: {
    chooseColor: 'Выберите цвет',
    color: 'Цвет',
    swatches: 'Образцы',
  },
  'zh-CN': {
    chooseColor: '选择颜色',
    color: '颜色',
    swatches: '色板',
  },
}
