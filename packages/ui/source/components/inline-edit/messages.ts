import type { Messages } from '../../internal/i18n/messages.js'

import type { InlineEditLabels } from './inline-edit.js'

export const messages: Messages<InlineEditLabels & { placeholder: string }> = {
  ar: {
    cancel: 'إلغاء',
    edit: 'تعديل',
    save: 'حفظ',
    placeholder: 'فارغ',
  },
  de: {
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    save: 'Speichern',
    placeholder: 'Leer',
  },
  en: {
    cancel: 'Cancel',
    edit: 'Edit',
    save: 'Save',
    placeholder: 'Empty',
  },
  es: {
    cancel: 'Cancelar',
    edit: 'Editar',
    save: 'Guardar',
    placeholder: 'Vacío',
  },
  fr: {
    cancel: 'Annuler',
    edit: 'Modifier',
    save: 'Enregistrer',
    placeholder: 'Vide',
  },
  it: {
    cancel: 'Annulla',
    edit: 'Modifica',
    save: 'Salva',
    placeholder: 'Vuoto',
  },
  ja: {
    cancel: 'キャンセル',
    edit: '編集',
    save: '保存',
    placeholder: '未入力',
  },
  ko: {
    cancel: '취소',
    edit: '편집',
    save: '저장',
    placeholder: '비어 있음',
  },
  'pt-BR': {
    cancel: 'Cancelar',
    edit: 'Editar',
    save: 'Salvar',
    placeholder: 'Vazio',
  },
  ru: {
    cancel: 'Отмена',
    edit: 'Изменить',
    save: 'Сохранить',
    placeholder: 'Пусто',
  },
  'zh-CN': {
    cancel: '取消',
    edit: '编辑',
    save: '保存',
    placeholder: '空',
  },
}
