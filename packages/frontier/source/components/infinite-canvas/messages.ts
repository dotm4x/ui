import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  canvas: string
  zoom: string
  zoomIn: string
  zoomOut: string
  fit: string
  resetZoom: (percent: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    canvas: 'لوحة العمل',
    zoom: 'التكبير',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    fit: 'ملاءمة للوحة',
    resetZoom: (percent: string) => `التكبير ${percent}، إعادة إلى 100%`,
  },
  de: {
    canvas: 'Zeichenfläche',
    zoom: 'Zoom',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    fit: 'An Fläche anpassen',
    resetZoom: (percent: string) => `Zoom ${percent}, auf 100 % zurücksetzen`,
  },
  en: {
    canvas: 'Canvas',
    zoom: 'Zoom',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fit: 'Fit to the canvas',
    resetZoom: (percent: string) => `Zoom ${percent}, reset to 100%`,
  },
  es: {
    canvas: 'Lienzo',
    zoom: 'Zoom',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    fit: 'Ajustar al lienzo',
    resetZoom: (percent: string) => `Zoom ${percent}, volver al 100 %`,
  },
  fr: {
    canvas: 'Canevas',
    zoom: 'Zoom',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    fit: 'Ajuster au canevas',
    resetZoom: (percent: string) => `Zoom ${percent}, revenir à 100 %`,
  },
  it: {
    canvas: 'Area di lavoro',
    zoom: 'Zoom',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    fit: 'Adatta all’area',
    resetZoom: (percent: string) => `Zoom ${percent}, ripristina al 100%`,
  },
  ja: {
    canvas: 'キャンバス',
    zoom: 'ズーム',
    zoomIn: '拡大',
    zoomOut: '縮小',
    fit: 'キャンバスに合わせる',
    resetZoom: (percent: string) => `ズーム${percent}、100%に戻す`,
  },
  ko: {
    canvas: '캔버스',
    zoom: '확대/축소',
    zoomIn: '확대',
    zoomOut: '축소',
    fit: '캔버스에 맞추기',
    resetZoom: (percent: string) => `확대 ${percent}, 100%로 되돌리기`,
  },
  'pt-BR': {
    canvas: 'Tela',
    zoom: 'Zoom',
    zoomIn: 'Ampliar',
    zoomOut: 'Reduzir',
    fit: 'Ajustar à tela',
    resetZoom: (percent: string) => `Zoom ${percent}, voltar a 100%`,
  },
  ru: {
    canvas: 'Холст',
    zoom: 'Масштаб',
    zoomIn: 'Увеличить',
    zoomOut: 'Уменьшить',
    fit: 'Вписать в холст',
    resetZoom: (percent: string) => `Масштаб ${percent}, сбросить до 100%`,
  },
  'zh-CN': {
    canvas: '画布',
    zoom: '缩放',
    zoomIn: '放大',
    zoomOut: '缩小',
    fit: '适应画布',
    resetZoom: (percent: string) => `缩放 ${percent}，重置为 100%`,
  },
}
