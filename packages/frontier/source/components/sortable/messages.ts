import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  reorder: (name: string) => string
  place: (position: number, total: number) => string
  pickedUp: (name: string, place: string) => string
  dropped: string
  moved: (name: string, place: string) => string
  cancelled: (name: string, place: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    reorder: (name: string) => `إعادة ترتيب ${name}`,
    place: (position: number, total: number) => `الموضع ${String(position)} من ${String(total)}`,
    pickedUp: (name: string, place: string) => `تم رفع ${name}، ${place}`,
    dropped: 'تم الإفلات',
    moved: (name: string, place: string) => `تم نقل ${name} إلى ${place}`,
    cancelled: (name: string, place: string) => `تم الإلغاء، عاد ${name} إلى ${place}`,
  },
  de: {
    reorder: (name: string) => `${name} verschieben`,
    place: (position: number, total: number) => `Position ${String(position)} von ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} aufgenommen, ${place}`,
    dropped: 'Abgelegt',
    moved: (name: string, place: string) => `${name} verschoben auf ${place}`,
    cancelled: (name: string, place: string) => `Abgebrochen, ${name} ist wieder auf ${place}`,
  },
  en: {
    reorder: (name: string) => `Reorder ${name}`,
    place: (position: number, total: number) => `position ${String(position)} of ${String(total)}`,
    pickedUp: (name: string, place: string) => `Picked up ${name}, ${place}`,
    dropped: 'Dropped',
    moved: (name: string, place: string) => `Moved ${name} to ${place}`,
    cancelled: (name: string, place: string) => `Cancelled, ${name} is back in ${place}`,
  },
  es: {
    reorder: (name: string) => `Reordenar ${name}`,
    place: (position: number, total: number) => `posición ${String(position)} de ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} levantado, ${place}`,
    dropped: 'Soltado',
    moved: (name: string, place: string) => `${name} movido a ${place}`,
    cancelled: (name: string, place: string) => `Cancelado, ${name} vuelve a ${place}`,
  },
  fr: {
    reorder: (name: string) => `Réordonner ${name}`,
    place: (position: number, total: number) => `position ${String(position)} sur ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} saisi, ${place}`,
    dropped: 'Déposé',
    moved: (name: string, place: string) => `${name} déplacé en ${place}`,
    cancelled: (name: string, place: string) => `Annulé, ${name} revient en ${place}`,
  },
  it: {
    reorder: (name: string) => `Riordina ${name}`,
    place: (position: number, total: number) => `posizione ${String(position)} di ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} preso, ${place}`,
    dropped: 'Rilasciato',
    moved: (name: string, place: string) => `${name} spostato in ${place}`,
    cancelled: (name: string, place: string) => `Annullato, ${name} torna in ${place}`,
  },
  ja: {
    reorder: (name: string) => `${name}を並べ替え`,
    place: (position: number, total: number) => `${String(total)}件中${String(position)}番目`,
    pickedUp: (name: string, place: string) => `${name}を持ち上げました、${place}`,
    dropped: '配置しました',
    moved: (name: string, place: string) => `${name}を移動しました: ${place}`,
    cancelled: (name: string, place: string) => `キャンセルしました。${name}は${place}に戻りました`,
  },
  ko: {
    reorder: (name: string) => `${name} 순서 변경`,
    place: (position: number, total: number) => `${String(total)}개 중 ${String(position)}번째`,
    pickedUp: (name: string, place: string) => `${name} 선택됨, ${place}`,
    dropped: '놓음',
    moved: (name: string, place: string) => `${name} 이동: ${place}`,
    cancelled: (name: string, place: string) => `취소됨, ${name}은(는) ${place}(으)로 돌아감`,
  },
  'pt-BR': {
    reorder: (name: string) => `Reordenar ${name}`,
    place: (position: number, total: number) => `posição ${String(position)} de ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} selecionado, ${place}`,
    dropped: 'Solto',
    moved: (name: string, place: string) => `${name} movido para ${place}`,
    cancelled: (name: string, place: string) => `Cancelado, ${name} voltou para ${place}`,
  },
  ru: {
    reorder: (name: string) => `Переместить ${name}`,
    place: (position: number, total: number) => `позиция ${String(position)} из ${String(total)}`,
    pickedUp: (name: string, place: string) => `${name} захвачен, ${place}`,
    dropped: 'Отпущено',
    moved: (name: string, place: string) => `${name} перемещён: ${place}`,
    cancelled: (name: string, place: string) => `Отменено, ${name} снова: ${place}`,
  },
  'zh-CN': {
    reorder: (name: string) => `重新排序 ${name}`,
    place: (position: number, total: number) => `第 ${String(position)} 位，共 ${String(total)} 位`,
    pickedUp: (name: string, place: string) => `已拿起 ${name}，${place}`,
    dropped: '已放下',
    moved: (name: string, place: string) => `已将 ${name} 移至${place}`,
    cancelled: (name: string, place: string) => `已取消，${name} 回到${place}`,
  },
}
