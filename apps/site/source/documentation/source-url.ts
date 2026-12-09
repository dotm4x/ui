/** The folder of a component in the repository. The illustrations share one. */
export function sourceUrl(group: string, component: string): string {
  const folder = group === 'illustrations' ? group : `${group}/${component}`

  return `https://github.com/dotm4x/ui/tree/main/packages/ui/source/components/${folder}`
}
