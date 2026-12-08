import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  chooseEmoji: string
}

export const messages: Messages<Texts> = {
  ar: {
    chooseEmoji: 'اختر رمزًا تعبيريًا',
  },
  de: {
    chooseEmoji: 'Emoji wählen',
  },
  en: {
    chooseEmoji: 'Choose an emoji',
  },
  es: {
    chooseEmoji: 'Elige un emoji',
  },
  fr: {
    chooseEmoji: 'Choisir un emoji',
  },
  it: {
    chooseEmoji: 'Scegli un’emoji',
  },
  ja: {
    chooseEmoji: '絵文字を選択',
  },
  ko: {
    chooseEmoji: '이모지 선택',
  },
  'pt-BR': {
    chooseEmoji: 'Escolha um emoji',
  },
  ru: {
    chooseEmoji: 'Выберите эмодзи',
  },
  'zh-CN': {
    chooseEmoji: '选择表情',
  },
}
