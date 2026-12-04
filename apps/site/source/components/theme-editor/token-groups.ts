export type TTabId = 'colors' | 'effects' | 'layout' | 'typography'

export interface TTokenGroup {
  id: string
  title: string
  names: readonly string[]
}

// First match wins, so a name lands in exactly one group.
const rules: readonly [TTabId, string, RegExp][] = [
  ['colors', 'Primary', /color-(?:on-)?primary/],
  ['colors', 'Secondary', /color-(?:on-)?secondary/],
  ['colors', 'Surfaces', /color-(?:surface|background)/],
  ['colors', 'Text', /color-text/],
  ['colors', 'Borders and focus', /color-(?:border|focus)/],
  ['colors', 'Status', /color-(?:on-)?(?:danger|success|warning|info)/],
  ['colors', 'Charts', /color-chart/],
  ['colors', 'More colors', /--frontier-color-/],
  ['typography', 'Families', /--frontier-font-family/],
  ['typography', 'Sizes', /--frontier-font-size/],
  ['typography', 'Weights', /--frontier-font-weight/],
  ['typography', 'Line height', /--frontier-line-height/],
  ['layout', 'Corners', /--frontier-radius/],
  ['layout', 'Spacing', /--frontier-spacing/],
  ['layout', 'Control sizes', /--frontier-(?:control-size|icon-size|item-height)/],
  ['layout', 'Borders and focus', /--frontier-(?:border|focus)/],
  ['effects', 'Shadows', /--frontier-shadow/],
  ['effects', 'Blur', /--frontier-blur/],
  ['effects', 'Durations', /--frontier-duration/],
  ['effects', 'Easing', /--frontier-easing/],
  ['effects', 'The rest', /./],
]

/** The variables of one tab, by group, narrowed to the names that hold the query. */
export function groupTokens(
  names: readonly string[],
  tab: TTabId,
  query = '',
): readonly TTokenGroup[] {
  const wanted = query.trim().toLowerCase()
  const owner = (name: string) => rules.findIndex(([, , match]) => match.test(name))

  return rules
    .map(([id, title], index) => ({
      tab: id,
      id: `${id}:${title}`,
      title,
      names: names.filter((name) => owner(name) === index && name.includes(wanted)),
    }))
    .filter((group) => group.tab === tab && group.names.length > 0)
    .map(({ id, title, names: held }) => ({ id, title, names: held }))
}

const tabTitles: readonly [TTabId, string][] = [
  ['colors', 'Colors'],
  ['typography', 'Typography'],
  ['layout', 'Layout'],
  ['effects', 'Effects'],
]

/** The matches of every tab, each group saying where it comes from. */
export function searchTokens(names: readonly string[], query: string): readonly TTokenGroup[] {
  return tabTitles.flatMap(([tab, tabTitle]) =>
    groupTokens(names, tab, query).map((group) => ({
      ...group,
      title: `${tabTitle}: ${group.title}`,
    })),
  )
}
