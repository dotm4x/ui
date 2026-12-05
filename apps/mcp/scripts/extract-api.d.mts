export function extractApi(
  libraryRoot: string,
  options?: { locations?: boolean },
): { components: { [component: string]: unknown }; exports: string[]; nativeSets: string[][] }
