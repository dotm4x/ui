import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  skip: string
}

export const messages: Messages<Texts> = {
  ar: { skip: 'تخطَّ إلى المحتوى' },
  de: { skip: 'Zum Inhalt springen' },
  en: { skip: 'Skip to content' },
  es: { skip: 'Saltar al contenido' },
  fr: { skip: 'Aller au contenu' },
  it: { skip: 'Vai al contenuto' },
  ja: { skip: '本文へスキップ' },
  ko: { skip: '본문으로 건너뛰기' },
  'pt-BR': { skip: 'Pular para o conteúdo' },
  ru: { skip: 'Перейти к содержимому' },
  'zh-CN': { skip: '跳到主要内容' },
}
