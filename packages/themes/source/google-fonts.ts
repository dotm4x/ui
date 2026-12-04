const categories: { [category: string]: string } = {
  serif: 'serif',
  monospace: 'monospace',
  handwriting: 'cursive',
}

/** The value of a font token for a Google family. */
export function googleFontValue(family: string, category: string): string {
  return `'${family}', ${categories[category] ?? 'sans-serif'}`
}

// shortcut: the shape of the value is what marks a Google family, so one typed by hand in the same
// shape is asked for too; keep a list in the theme if that ever matters.
const picked = /^'([A-Za-z0-9 ]+)', (?:sans-serif|serif|monospace|cursive)$/

/** The family of a value the picker wrote, or nothing for any other font stack. */
export function googleFamily(value: string): string | undefined {
  return picked.exec(value)?.[1]
}

/** The stylesheets of the Google families a theme uses. */
export function googleFontUrls(values: { [token: string]: string }): readonly string[] {
  const families = Object.entries(values).flatMap(([token, value]) =>
    token.startsWith('--frontier-font-family') ? (googleFamily(value) ?? []) : [],
  )

  // The first version of the API skips a weight a family does not have, instead of failing.
  return [...new Set(families)].map(
    (family) =>
      `https://fonts.googleapis.com/css?family=${family.replaceAll(' ', '+')}:400,500,600,700&display=swap`,
  )
}
