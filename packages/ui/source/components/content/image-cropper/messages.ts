import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  frame: string
  instructions: string
  zoom: string
}

export const messages: Messages<Texts> = {
  ar: {
    frame: 'منطقة القص',
    instructions: 'حرّك الصورة بمفاتيح الأسهم وكبّر أو صغّر بزرّي زائد وناقص.',
    zoom: 'التكبير',
  },
  de: {
    frame: 'Zuschnittbereich',
    instructions: 'Bild mit den Pfeiltasten verschieben, mit Plus und Minus zoomen.',
    zoom: 'Zoom',
  },
  en: {
    frame: 'Crop area',
    instructions: 'Move the picture with the arrow keys. Zoom with plus and minus.',
    zoom: 'Zoom',
  },
  es: {
    frame: 'Área de recorte',
    instructions: 'Mueve la imagen con las flechas. Acerca con más y menos.',
    zoom: 'Zoom',
  },
  fr: {
    frame: 'Zone de recadrage',
    instructions: 'Déplacez l’image avec les flèches. Zoomez avec plus et moins.',
    zoom: 'Zoom',
  },
  it: {
    frame: 'Area di ritaglio',
    instructions: 'Sposta l’immagine con le frecce. Ingrandisci con più e meno.',
    zoom: 'Zoom',
  },
  ja: {
    frame: '切り抜き範囲',
    instructions: '矢印キーで画像を移動し、+と-で拡大縮小します。',
    zoom: 'ズーム',
  },
  ko: {
    frame: '자르기 영역',
    instructions: '방향키로 이미지를 옮기고 +와 -로 확대·축소하세요.',
    zoom: '확대/축소',
  },
  'pt-BR': {
    frame: 'Área de corte',
    instructions: 'Mova a imagem com as setas. Amplie com mais e menos.',
    zoom: 'Zoom',
  },
  ru: {
    frame: 'Область обрезки',
    instructions: 'Двигайте изображение стрелками, масштаб — плюс и минус.',
    zoom: 'Масштаб',
  },
  'zh-CN': {
    frame: '裁剪区域',
    instructions: '用方向键移动图片，用加号和减号缩放。',
    zoom: '缩放',
  },
}
