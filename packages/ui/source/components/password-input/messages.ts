import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  hide: string
  show: string
}

export const messages: Messages<Texts> = {
  ar: {
    hide: 'إخفاء كلمة المرور',
    show: 'إظهار كلمة المرور',
  },
  de: {
    hide: 'Passwort verbergen',
    show: 'Passwort anzeigen',
  },
  en: {
    hide: 'Hide password',
    show: 'Show password',
  },
  es: {
    hide: 'Ocultar contraseña',
    show: 'Mostrar contraseña',
  },
  fr: {
    hide: 'Masquer le mot de passe',
    show: 'Afficher le mot de passe',
  },
  it: {
    hide: 'Nascondi password',
    show: 'Mostra password',
  },
  ja: {
    hide: 'パスワードを隠す',
    show: 'パスワードを表示',
  },
  ko: {
    hide: '비밀번호 숨기기',
    show: '비밀번호 표시',
  },
  'pt-BR': {
    hide: 'Ocultar senha',
    show: 'Mostrar senha',
  },
  ru: {
    hide: 'Скрыть пароль',
    show: 'Показать пароль',
  },
  'zh-CN': {
    hide: '隐藏密码',
    show: '显示密码',
  },
}
