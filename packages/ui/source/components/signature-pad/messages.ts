import type { Messages } from '../../internal/i18n/messages.js'

import type { SignaturePadLabels } from './types.js'

export const messages: Messages<SignaturePadLabels & { placeholder: string }> = {
  ar: {
    clear: 'مسح التوقيع',
    empty: 'لا يوجد توقيع بعد',
    signed: 'تم رسم التوقيع',
    undo: 'تراجع عن آخر خط',
    placeholder: 'وقّع هنا',
  },
  de: {
    clear: 'Unterschrift löschen',
    empty: 'Noch keine Unterschrift',
    signed: 'Unterschrift gezeichnet',
    undo: 'Letzten Strich rückgängig',
    placeholder: 'Hier unterschreiben',
  },
  en: {
    clear: 'Clear signature',
    empty: 'No signature yet',
    signed: 'Signature drawn',
    undo: 'Undo last stroke',
    placeholder: 'Sign here',
  },
  es: {
    clear: 'Borrar firma',
    empty: 'Aún no hay firma',
    signed: 'Firma dibujada',
    undo: 'Deshacer último trazo',
    placeholder: 'Firma aquí',
  },
  fr: {
    clear: 'Effacer la signature',
    empty: 'Pas encore de signature',
    signed: 'Signature tracée',
    undo: 'Annuler le dernier trait',
    placeholder: 'Signez ici',
  },
  it: {
    clear: 'Cancella firma',
    empty: 'Ancora nessuna firma',
    signed: 'Firma tracciata',
    undo: 'Annulla ultimo tratto',
    placeholder: 'Firma qui',
  },
  ja: {
    clear: '署名を消去',
    empty: '署名はまだありません',
    signed: '署名済み',
    undo: '最後の線を取り消す',
    placeholder: 'ここに署名',
  },
  ko: {
    clear: '서명 지우기',
    empty: '아직 서명 없음',
    signed: '서명 완료',
    undo: '마지막 획 취소',
    placeholder: '여기에 서명',
  },
  'pt-BR': {
    clear: 'Limpar assinatura',
    empty: 'Ainda sem assinatura',
    signed: 'Assinatura desenhada',
    undo: 'Desfazer último traço',
    placeholder: 'Assine aqui',
  },
  ru: {
    clear: 'Очистить подпись',
    empty: 'Подписи пока нет',
    signed: 'Подпись нарисована',
    undo: 'Отменить последний штрих',
    placeholder: 'Распишитесь здесь',
  },
  'zh-CN': {
    clear: '清除签名',
    empty: '尚未签名',
    signed: '已签名',
    undo: '撤销上一笔',
    placeholder: '在此签名',
  },
}
