export type ChangeKind = 'Breaking' | 'New' | 'Fixed'

const kinds: { [heading: string]: ChangeKind } = {
  Major: 'Breaking',
  Minor: 'New',
  Patch: 'Fixed',
}

/** The versions of the package's changelog, without the commit each entry came from. */
export function parseChangelog(
  markdown: string,
): { version: string; groups: { kind: ChangeKind; body: string }[] }[] {
  return markdown
    .replaceAll(/^- [0-9a-f]{7,40}: /gm, '- ')
    .split(/^## /m)
    .slice(1)
    .map((release) => {
      const [version = '', ...groups] = release.split(/^### /m)

      return {
        version: version.trim(),
        groups: groups.map((group) => {
          const [heading = '', ...body] = group.split('\n')

          return { kind: kinds[heading.split(' ')[0] ?? ''] ?? 'Fixed', body: body.join('\n') }
        }),
      }
    })
}
