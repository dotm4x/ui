const illustrations = /^(blueprint|illustration|[a-z-]+-drawing)$/

/** The folder of a component in the repository. */
export function sourceUrl(component: string): string {
  const folder = illustrations.test(component) ? 'illustrations' : `components/${component}`

  return `https://github.com/dotm4x/ui/tree/main/packages/ui/source/${folder}`
}
