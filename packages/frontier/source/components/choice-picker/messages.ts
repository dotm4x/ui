import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  choose: string
  done: string
  other: string
}

export const messages: Messages<Texts> = {
  ar: { choose: 'اختر', done: 'تم', other: 'أخرى' },
  de: { choose: 'Wählen', done: 'Fertig', other: 'Sonstige' },
  en: { choose: 'Choose', done: 'Done', other: 'Other' },
  es: { choose: 'Elegir', done: 'Listo', other: 'Otros' },
  fr: { choose: 'Choisir', done: 'Terminer', other: 'Autres' },
  it: { choose: 'Scegli', done: 'Fine', other: 'Altro' },
  ja: { choose: '選択', done: '完了', other: 'その他' },
  ko: { choose: '선택', done: '완료', other: '기타' },
  'pt-BR': { choose: 'Escolher', done: 'Concluir', other: 'Outros' },
  ru: { choose: 'Выбрать', done: 'Готово', other: 'Другое' },
  'zh-CN': { choose: '选择', done: '完成', other: '其他' },
}
