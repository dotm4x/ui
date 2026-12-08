import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  image: string
  controls: string
  zoomIn: string
  zoomOut: string
  close: string
}

export const messages: Messages<Texts> = {
  ar: {
    image: 'صورة',
    controls: 'أدوات الصورة',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    close: 'إغلاق',
  },
  de: {
    image: 'Bild',
    controls: 'Bildsteuerung',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    close: 'Schließen',
  },
  en: {
    image: 'Image',
    controls: 'Image controls',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    close: 'Close',
  },
  es: {
    image: 'Imagen',
    controls: 'Controles de imagen',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    close: 'Cerrar',
  },
  fr: {
    image: 'Image',
    controls: 'Commandes de l’image',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    close: 'Fermer',
  },
  it: {
    image: 'Immagine',
    controls: 'Controlli immagine',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    close: 'Chiudi',
  },
  ja: {
    image: '画像',
    controls: '画像の操作',
    zoomIn: '拡大',
    zoomOut: '縮小',
    close: '閉じる',
  },
  ko: {
    image: '이미지',
    controls: '이미지 컨트롤',
    zoomIn: '확대',
    zoomOut: '축소',
    close: '닫기',
  },
  'pt-BR': {
    image: 'Imagem',
    controls: 'Controles da imagem',
    zoomIn: 'Ampliar',
    zoomOut: 'Reduzir',
    close: 'Fechar',
  },
  ru: {
    image: 'Изображение',
    controls: 'Управление изображением',
    zoomIn: 'Увеличить масштаб',
    zoomOut: 'Уменьшить масштаб',
    close: 'Закрыть',
  },
  'zh-CN': {
    image: '图片',
    controls: '图片控制',
    zoomIn: '放大',
    zoomOut: '缩小',
    close: '关闭',
  },
}
