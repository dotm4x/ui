import type { Messages } from '../../internal/i18n/messages.js'

import type { TourLabels } from './tour.js'

export const messages: Messages<TourLabels> = {
  ar: {
    back: 'رجوع',
    finish: 'تم',
    next: 'التالي',
    progress: (step: number, total: number) => `الخطوة ${String(step)} من ${String(total)}`,
    skip: 'تخطي الجولة',
  },
  de: {
    back: 'Zurück',
    finish: 'Fertig',
    next: 'Weiter',
    progress: (step: number, total: number) => `Schritt ${String(step)} von ${String(total)}`,
    skip: 'Tour überspringen',
  },
  en: {
    back: 'Back',
    finish: 'Done',
    next: 'Next',
    progress: (step: number, total: number) => `Step ${String(step)} of ${String(total)}`,
    skip: 'Skip tour',
  },
  es: {
    back: 'Atrás',
    finish: 'Listo',
    next: 'Siguiente',
    progress: (step: number, total: number) => `Paso ${String(step)} de ${String(total)}`,
    skip: 'Omitir recorrido',
  },
  fr: {
    back: 'Retour',
    finish: 'Terminer',
    next: 'Suivant',
    progress: (step: number, total: number) => `Étape ${String(step)} sur ${String(total)}`,
    skip: 'Passer la visite',
  },
  it: {
    back: 'Indietro',
    finish: 'Fine',
    next: 'Avanti',
    progress: (step: number, total: number) => `Passaggio ${String(step)} di ${String(total)}`,
    skip: 'Salta il tour',
  },
  ja: {
    back: '戻る',
    finish: '完了',
    next: '次へ',
    progress: (step: number, total: number) => `${String(total)}ステップ中${String(step)}`,
    skip: 'ツアーをスキップ',
  },
  ko: {
    back: '뒤로',
    finish: '완료',
    next: '다음',
    progress: (step: number, total: number) => `${String(total)}단계 중 ${String(step)}단계`,
    skip: '둘러보기 건너뛰기',
  },
  'pt-BR': {
    back: 'Voltar',
    finish: 'Concluir',
    next: 'Próximo',
    progress: (step: number, total: number) => `Passo ${String(step)} de ${String(total)}`,
    skip: 'Pular tour',
  },
  ru: {
    back: 'Назад',
    finish: 'Готово',
    next: 'Далее',
    progress: (step: number, total: number) => `Шаг ${String(step)} из ${String(total)}`,
    skip: 'Пропустить',
  },
  'zh-CN': {
    back: '上一步',
    finish: '完成',
    next: '下一步',
    progress: (step: number, total: number) => `第 ${String(step)} 步，共 ${String(total)} 步`,
    skip: '跳过导览',
  },
}
