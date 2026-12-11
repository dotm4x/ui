import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  back: string
  next: string
  skip: string
  start: string
  tour: string
  progress: (current: number, total: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    back: 'رجوع',
    next: 'التالي',
    skip: 'تخطٍّ',
    start: 'ابدأ',
    tour: 'جولة تعريفية',
    progress: (current, total) => `الخطوة ${String(current)} من ${String(total)}`,
  },
  de: {
    back: 'Zurück',
    next: 'Weiter',
    skip: 'Überspringen',
    start: 'Los geht’s',
    tour: 'Rundgang starten',
    progress: (current, total) => `Schritt ${String(current)} von ${String(total)}`,
  },
  en: {
    back: 'Back',
    next: 'Next',
    skip: 'Skip',
    start: 'Get started',
    tour: 'Take the tour',
    progress: (current, total) => `Step ${String(current)} of ${String(total)}`,
  },
  es: {
    back: 'Atrás',
    next: 'Siguiente',
    skip: 'Omitir',
    start: 'Empezar',
    tour: 'Ver el recorrido',
    progress: (current, total) => `Paso ${String(current)} de ${String(total)}`,
  },
  fr: {
    back: 'Retour',
    next: 'Suivant',
    skip: 'Passer',
    start: 'Commencer',
    tour: 'Suivre la visite',
    progress: (current, total) => `Étape ${String(current)} sur ${String(total)}`,
  },
  it: {
    back: 'Indietro',
    next: 'Avanti',
    skip: 'Salta',
    start: 'Inizia',
    tour: 'Fai il tour',
    progress: (current, total) => `Passaggio ${String(current)} di ${String(total)}`,
  },
  ja: {
    back: '戻る',
    next: '次へ',
    skip: 'スキップ',
    start: '始める',
    tour: 'ツアーを見る',
    progress: (current, total) => `ステップ ${String(current)}/${String(total)}`,
  },
  ko: {
    back: '뒤로',
    next: '다음',
    skip: '건너뛰기',
    start: '시작하기',
    tour: '둘러보기',
    progress: (current, total) => `${String(total)}단계 중 ${String(current)}단계`,
  },
  'pt-BR': {
    back: 'Voltar',
    next: 'Avançar',
    skip: 'Pular',
    start: 'Começar',
    tour: 'Fazer o tour',
    progress: (current, total) => `Etapa ${String(current)} de ${String(total)}`,
  },
  ru: {
    back: 'Назад',
    next: 'Далее',
    skip: 'Пропустить',
    start: 'Начать',
    tour: 'Пройти обзор',
    progress: (current, total) => `Шаг ${String(current)} из ${String(total)}`,
  },
  'zh-CN': {
    back: '返回',
    next: '下一步',
    skip: '跳过',
    start: '开始使用',
    tour: '查看导览',
    progress: (current, total) => `第 ${String(current)} 步，共 ${String(total)} 步`,
  },
}
