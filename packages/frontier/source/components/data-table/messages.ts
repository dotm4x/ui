import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  rowsPerPage: string
  pageOf: (page: number, pageCount: number) => string
  selected: (selected: number, total: number) => string
  view: string
  noResults: string
  noResultsDescription: string
  selectAll: string
  selectRow: string
}

export const messages: Messages<Texts> = {
  ar: {
    rowsPerPage: 'صفوف لكل صفحة',
    pageOf: (page: number, pageCount: number) => `صفحة ${String(page)} من ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `تم تحديد ${String(selected)} من ${String(total)} صفوف.`,
    view: 'عرض',
    noResults: 'لا توجد نتائج',
    noResultsDescription: 'لا توجد صفوف تطابق عوامل التصفية.',
    selectAll: 'تحديد كل صفوف الصفحة',
    selectRow: 'تحديد الصف',
  },
  de: {
    rowsPerPage: 'Zeilen pro Seite',
    pageOf: (page: number, pageCount: number) => `Seite ${String(page)} von ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} von ${String(total)} Zeilen ausgewählt.`,
    view: 'Ansicht',
    noResults: 'Keine Ergebnisse',
    noResultsDescription: 'Keine Zeile entspricht den Filtern.',
    selectAll: 'Alle Zeilen dieser Seite auswählen',
    selectRow: 'Zeile auswählen',
  },
  en: {
    rowsPerPage: 'Rows per page',
    pageOf: (page: number, pageCount: number) => `Page ${String(page)} of ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} of ${String(total)} row(s) selected.`,
    view: 'View',
    noResults: 'No results',
    noResultsDescription: 'No rows match the current filters.',
    selectAll: 'Select all rows on this page',
    selectRow: 'Select row',
  },
  es: {
    rowsPerPage: 'Filas por página',
    pageOf: (page: number, pageCount: number) => `Página ${String(page)} de ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} de ${String(total)} filas seleccionadas.`,
    view: 'Vista',
    noResults: 'Sin resultados',
    noResultsDescription: 'Ninguna fila coincide con los filtros.',
    selectAll: 'Seleccionar las filas de esta página',
    selectRow: 'Seleccionar fila',
  },
  fr: {
    rowsPerPage: 'Lignes par page',
    pageOf: (page: number, pageCount: number) => `Page ${String(page)} sur ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} ligne(s) sur ${String(total)} sélectionnée(s).`,
    view: 'Affichage',
    noResults: 'Aucun résultat',
    noResultsDescription: 'Aucune ligne ne correspond aux filtres.',
    selectAll: 'Sélectionner les lignes de cette page',
    selectRow: 'Sélectionner la ligne',
  },
  it: {
    rowsPerPage: 'Righe per pagina',
    pageOf: (page: number, pageCount: number) => `Pagina ${String(page)} di ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} di ${String(total)} righe selezionate.`,
    view: 'Vista',
    noResults: 'Nessun risultato',
    noResultsDescription: 'Nessuna riga corrisponde ai filtri.',
    selectAll: 'Seleziona le righe di questa pagina',
    selectRow: 'Seleziona riga',
  },
  ja: {
    rowsPerPage: '1ページの行数',
    pageOf: (page: number, pageCount: number) =>
      `${String(pageCount)}ページ中${String(page)}ページ`,
    selected: (selected: number, total: number) =>
      `${String(total)}行中${String(selected)}行を選択`,
    view: '表示',
    noResults: '結果がありません',
    noResultsDescription: '条件に一致する行がありません。',
    selectAll: 'このページの全行を選択',
    selectRow: '行を選択',
  },
  ko: {
    rowsPerPage: '페이지당 행 수',
    pageOf: (page: number, pageCount: number) =>
      `${String(pageCount)}페이지 중 ${String(page)}페이지`,
    selected: (selected: number, total: number) =>
      `${String(total)}개 중 ${String(selected)}개 행 선택`,
    view: '보기',
    noResults: '결과 없음',
    noResultsDescription: '필터에 맞는 행이 없습니다.',
    selectAll: '이 페이지의 모든 행 선택',
    selectRow: '행 선택',
  },
  'pt-BR': {
    rowsPerPage: 'Linhas por página',
    pageOf: (page: number, pageCount: number) => `Página ${String(page)} de ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `${String(selected)} de ${String(total)} linhas selecionadas.`,
    view: 'Exibir',
    noResults: 'Nenhum resultado',
    noResultsDescription: 'Nenhuma linha corresponde aos filtros.',
    selectAll: 'Selecionar as linhas desta página',
    selectRow: 'Selecionar linha',
  },
  ru: {
    rowsPerPage: 'Строк на странице',
    pageOf: (page: number, pageCount: number) => `Страница ${String(page)} из ${String(pageCount)}`,
    selected: (selected: number, total: number) =>
      `Выбрано строк: ${String(selected)} из ${String(total)}.`,
    view: 'Вид',
    noResults: 'Нет результатов',
    noResultsDescription: 'Нет строк по заданным фильтрам.',
    selectAll: 'Выбрать все строки на странице',
    selectRow: 'Выбрать строку',
  },
  'zh-CN': {
    rowsPerPage: '每页行数',
    pageOf: (page: number, pageCount: number) =>
      `第 ${String(page)} 页，共 ${String(pageCount)} 页`,
    selected: (selected: number, total: number) =>
      `已选择 ${String(selected)} / ${String(total)} 行`,
    view: '视图',
    noResults: '无结果',
    noResultsDescription: '没有符合筛选条件的行。',
    selectAll: '选择本页所有行',
    selectRow: '选择行',
  },
}
