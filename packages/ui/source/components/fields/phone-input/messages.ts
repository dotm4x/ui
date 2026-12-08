import type { Messages } from '../../internal/i18n/messages.js'

import type { PhoneInputLabels } from './types.js'

export const messages: Messages<PhoneInputLabels> = {
  ar: {
    all: 'كل الدول',
    country: 'الدولة',
    empty: 'لم يتم العثور على دولة',
    preferred: 'مقترحة',
    search: 'ابحث بالاسم أو الرمز',
  },
  de: {
    all: 'Alle Länder',
    country: 'Land',
    empty: 'Kein Land gefunden',
    preferred: 'Vorschläge',
    search: 'Nach Name oder Vorwahl suchen',
  },
  en: {
    all: 'All countries',
    country: 'Country',
    empty: 'No country found',
    preferred: 'Suggested',
    search: 'Search by name or code',
  },
  es: {
    all: 'Todos los países',
    country: 'País',
    empty: 'No se encontró el país',
    preferred: 'Sugeridos',
    search: 'Busca por nombre o código',
  },
  fr: {
    all: 'Tous les pays',
    country: 'Pays',
    empty: 'Aucun pays trouvé',
    preferred: 'Suggérés',
    search: 'Rechercher par nom ou indicatif',
  },
  it: {
    all: 'Tutti i paesi',
    country: 'Paese',
    empty: 'Nessun paese trovato',
    preferred: 'Suggeriti',
    search: 'Cerca per nome o prefisso',
  },
  ja: {
    all: 'すべての国',
    country: '国',
    empty: '該当する国がありません',
    preferred: 'おすすめ',
    search: '国名やコードで検索',
  },
  ko: {
    all: '모든 국가',
    country: '국가',
    empty: '국가를 찾을 수 없음',
    preferred: '추천',
    search: '이름 또는 번호로 검색',
  },
  'pt-BR': {
    all: 'Todos os países',
    country: 'País',
    empty: 'Nenhum país encontrado',
    preferred: 'Sugeridos',
    search: 'Busque por nome ou código',
  },
  ru: {
    all: 'Все страны',
    country: 'Страна',
    empty: 'Страна не найдена',
    preferred: 'Рекомендуемые',
    search: 'Поиск по названию или коду',
  },
  'zh-CN': {
    all: '所有国家/地区',
    country: '国家/地区',
    empty: '未找到国家/地区',
    preferred: '推荐',
    search: '按名称或区号搜索',
  },
}
