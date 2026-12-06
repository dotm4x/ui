import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  previousSlide: string
  nextSlide: string
  slides: string
  goToSlide: (slide: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    previousSlide: 'الشريحة السابقة',
    nextSlide: 'الشريحة التالية',
    slides: 'الشرائح',
    goToSlide: (slide: number) => `الانتقال إلى الشريحة ${String(slide)}`,
  },
  de: {
    previousSlide: 'Vorherige Folie',
    nextSlide: 'Nächste Folie',
    slides: 'Folien',
    goToSlide: (slide: number) => `Zu Folie ${String(slide)}`,
  },
  en: {
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    slides: 'Slides',
    goToSlide: (slide: number) => `Go to slide ${String(slide)}`,
  },
  es: {
    previousSlide: 'Diapositiva anterior',
    nextSlide: 'Diapositiva siguiente',
    slides: 'Diapositivas',
    goToSlide: (slide: number) => `Ir a la diapositiva ${String(slide)}`,
  },
  fr: {
    previousSlide: 'Diapositive précédente',
    nextSlide: 'Diapositive suivante',
    slides: 'Diapositives',
    goToSlide: (slide: number) => `Aller à la diapositive ${String(slide)}`,
  },
  it: {
    previousSlide: 'Diapositiva precedente',
    nextSlide: 'Diapositiva successiva',
    slides: 'Diapositive',
    goToSlide: (slide: number) => `Vai alla diapositiva ${String(slide)}`,
  },
  ja: {
    previousSlide: '前のスライド',
    nextSlide: '次のスライド',
    slides: 'スライド',
    goToSlide: (slide: number) => `スライド${String(slide)}へ移動`,
  },
  ko: {
    previousSlide: '이전 슬라이드',
    nextSlide: '다음 슬라이드',
    slides: '슬라이드',
    goToSlide: (slide: number) => `${String(slide)}번 슬라이드로 이동`,
  },
  'pt-BR': {
    previousSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
    slides: 'Slides',
    goToSlide: (slide: number) => `Ir para o slide ${String(slide)}`,
  },
  ru: {
    previousSlide: 'Предыдущий слайд',
    nextSlide: 'Следующий слайд',
    slides: 'Слайды',
    goToSlide: (slide: number) => `Перейти к слайду ${String(slide)}`,
  },
  'zh-CN': {
    previousSlide: '上一张',
    nextSlide: '下一张',
    slides: '幻灯片',
    goToSlide: (slide: number) => `转到第 ${String(slide)} 张`,
  },
}
