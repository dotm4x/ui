import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  previous: string
  next: string
  thumbnails: string
}

export const messages: Messages<Texts> = {
  ar: {
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
    thumbnails: 'الصور المصغرة',
  },
  de: {
    previous: 'Vorheriges Bild',
    next: 'Nächstes Bild',
    thumbnails: 'Vorschaubilder',
  },
  en: {
    previous: 'Previous image',
    next: 'Next image',
    thumbnails: 'Thumbnails',
  },
  es: {
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
    thumbnails: 'Miniaturas',
  },
  fr: {
    previous: 'Image précédente',
    next: 'Image suivante',
    thumbnails: 'Vignettes',
  },
  it: {
    previous: 'Immagine precedente',
    next: 'Immagine successiva',
    thumbnails: 'Miniature',
  },
  ja: {
    previous: '前の画像',
    next: '次の画像',
    thumbnails: 'サムネイル',
  },
  ko: {
    previous: '이전 이미지',
    next: '다음 이미지',
    thumbnails: '미리보기 이미지',
  },
  'pt-BR': {
    previous: 'Imagem anterior',
    next: 'Próxima imagem',
    thumbnails: 'Miniaturas',
  },
  ru: {
    previous: 'Предыдущее изображение',
    next: 'Следующее изображение',
    thumbnails: 'Миниатюры',
  },
  'zh-CN': {
    previous: '上一张图片',
    next: '下一张图片',
    thumbnails: '缩略图',
  },
}
