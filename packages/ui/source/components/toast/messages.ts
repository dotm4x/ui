import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  dismiss: string
  notifications: string
  top: string
  bottom: string
  left: string
  right: string
  center: string
}

export const messages: Messages<Texts> = {
  ar: {
    dismiss: 'تجاهل الإشعار',
    notifications: 'الإشعارات',
    top: 'أعلى',
    bottom: 'أسفل',
    left: 'يسار',
    right: 'يمين',
    center: 'وسط',
  },
  de: {
    dismiss: 'Benachrichtigung schließen',
    notifications: 'Benachrichtigungen',
    top: 'oben',
    bottom: 'unten',
    left: 'links',
    right: 'rechts',
    center: 'Mitte',
  },
  en: {
    dismiss: 'Dismiss notification',
    notifications: 'Notifications',
    top: 'top',
    bottom: 'bottom',
    left: 'left',
    right: 'right',
    center: 'center',
  },
  es: {
    dismiss: 'Descartar notificación',
    notifications: 'Notificaciones',
    top: 'arriba',
    bottom: 'abajo',
    left: 'izquierda',
    right: 'derecha',
    center: 'centro',
  },
  fr: {
    dismiss: 'Ignorer la notification',
    notifications: 'Notifications',
    top: 'en haut',
    bottom: 'en bas',
    left: 'à gauche',
    right: 'à droite',
    center: 'au centre',
  },
  it: {
    dismiss: 'Ignora notifica',
    notifications: 'Notifiche',
    top: 'in alto',
    bottom: 'in basso',
    left: 'a sinistra',
    right: 'a destra',
    center: 'al centro',
  },
  ja: {
    dismiss: '通知を閉じる',
    notifications: '通知',
    top: '上',
    bottom: '下',
    left: '左',
    right: '右',
    center: '中央',
  },
  ko: {
    dismiss: '알림 닫기',
    notifications: '알림',
    top: '상단',
    bottom: '하단',
    left: '왼쪽',
    right: '오른쪽',
    center: '가운데',
  },
  'pt-BR': {
    dismiss: 'Dispensar notificação',
    notifications: 'Notificações',
    top: 'em cima',
    bottom: 'embaixo',
    left: 'esquerda',
    right: 'direita',
    center: 'centro',
  },
  ru: {
    dismiss: 'Закрыть уведомление',
    notifications: 'Уведомления',
    top: 'сверху',
    bottom: 'снизу',
    left: 'слева',
    right: 'справа',
    center: 'по центру',
  },
  'zh-CN': {
    dismiss: '关闭通知',
    notifications: '通知',
    top: '顶部',
    bottom: '底部',
    left: '左侧',
    right: '右侧',
    center: '居中',
  },
}
