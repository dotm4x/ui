import type { TTheme } from './theme.js'

function accent(light: string, dark: string, onDark: string): Pick<TTheme, 'dark' | 'light'> {
  const set = (color: string, on: string, toward: string) => ({
    '--frontier-color-primary': color,
    '--frontier-color-on-primary': on,
    '--frontier-color-primary-hover': `color-mix(in srgb, ${color}, ${toward} 12%)`,
    '--frontier-color-primary-active': `color-mix(in srgb, ${color}, ${toward} 24%)`,
    '--frontier-color-focus': color,
  })

  return { light: set(light, '#ffffff', 'black'), dark: set(dark, onDark, 'white') }
}

export interface TAccent {
  name: string
  swatch: string
  colors: Pick<TTheme, 'dark' | 'light'>
}

export const accents: readonly TAccent[] = [
  { name: 'Ink', swatch: '#171717', colors: { light: {}, dark: {} } },
  { name: 'Blue', swatch: '#1d4ed8', colors: accent('#1d4ed8', '#7ab0ff', '#0b1220') },
  { name: 'Violet', swatch: '#6d28d9', colors: accent('#6d28d9', '#b794ff', '#170b2e') },
  { name: 'Teal', swatch: '#0f766e', colors: accent('#0f766e', '#5eead4', '#031412') },
  { name: 'Green', swatch: '#166534', colors: accent('#166534', '#6fdc98', '#06180d') },
  { name: 'Rose', swatch: '#be123c', colors: accent('#be123c', '#ff8aa2', '#2a0610') },
  { name: 'Amber', swatch: '#92400e', colors: accent('#92400e', '#fbbf5b', '#241403') },
]

/** An accent of any color the visitor picks. */
export function customAccent(color: string): Pick<TTheme, 'dark' | 'light'> {
  return accent(color, `color-mix(in srgb, ${color}, white 45%)`, '#0b0b0b')
}

const accentTokens = Object.keys(accents[1]?.colors.light ?? {})

/** The theme with another accent, keeping every other choice. */
export function withAccent(theme: TTheme, colors: Pick<TTheme, 'dark' | 'light'>): TTheme {
  const without = (values: { [token: string]: string }) =>
    Object.fromEntries(Object.entries(values).filter(([token]) => !accentTokens.includes(token)))

  return {
    ...theme,
    light: { ...without(theme.light), ...colors.light },
    dark: { ...without(theme.dark), ...colors.dark },
  }
}

function scale(prefix: string, names: readonly string[], values: readonly string[]) {
  return Object.fromEntries(
    names.map((name, index) => [`--frontier-${prefix}-${name}`, values[index] ?? '0']),
  )
}

const radii = (values: readonly string[]) =>
  scale('radius', ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'], values)
const heights = (values: readonly string[]) =>
  scale('control-size', ['small', 'medium', 'large'], values)
const durations = (values: readonly string[]) =>
  scale('duration', ['fast', 'base', 'medium', 'slow', 'enter', 'exit'], values)

/** A quick choice: the variables each of its answers sets. An empty answer is Frontier's own. */
export interface TChoice {
  label: string
  options: readonly { label: string; value: string; tokens: { [token: string]: string } }[]
}

export const corners: TChoice = {
  label: 'Corners',
  options: [
    { label: 'None', value: 'none', tokens: radii(['0', '0', '0', '0', '0', '0', '0']) },
    {
      label: 'Small',
      value: 'small',
      tokens: radii(['0.125rem', '0.25rem', '0.375rem', '0.5rem', '0.75rem', '1rem', '0.5rem']),
    },
    { label: 'Medium', value: 'default', tokens: {} },
    {
      label: 'Large',
      value: 'large',
      tokens: radii(['0.5rem', '1rem', '1.25rem', '1.75rem', '2.25rem', '2.75rem', '9999px']),
    },
  ],
}

export const typefaces: TChoice = {
  label: 'Typeface',
  options: [
    { label: 'Outfit', value: 'default', tokens: {} },
    {
      label: 'System',
      value: 'system',
      tokens: { '--frontier-font-family': 'system-ui, sans-serif' },
    },
    {
      label: 'Serif',
      value: 'serif',
      tokens: { '--frontier-font-family': "'Iowan Old Style', Georgia, serif" },
    },
    {
      label: 'Mono',
      value: 'mono',
      tokens: { '--frontier-font-family': 'var(--frontier-font-family-mono)' },
    },
  ],
}

export const density: TChoice = {
  label: 'Density',
  options: [
    { label: 'Compact', value: 'compact', tokens: heights(['1.75rem', '2.125rem', '2.5rem']) },
    { label: 'Normal', value: 'default', tokens: {} },
    { label: 'Roomy', value: 'roomy', tokens: heights(['2.25rem', '2.875rem', '3.25rem']) },
  ],
}

export const shadows: TChoice = {
  label: 'Shadows',
  options: [
    {
      label: 'None',
      value: 'none',
      tokens: scale('shadow', ['sm', 'md', 'lg'], ['none', 'none', 'none']),
    },
    { label: 'Soft', value: 'default', tokens: {} },
    {
      label: 'Strong',
      value: 'strong',
      tokens: scale(
        'shadow',
        ['sm', 'md', 'lg'],
        [
          '0 2px 4px var(--frontier-color-shadow-strong)',
          '0 6px 16px var(--frontier-color-shadow-strong)',
          '0 16px 40px var(--frontier-color-shadow-strong)',
        ],
      ),
    },
  ],
}

export const motion: TChoice = {
  label: 'Motion',
  options: [
    {
      label: 'Calm',
      value: 'calm',
      tokens: durations(['200ms', '260ms', '320ms', '1200ms', '560ms', '380ms']),
    },
    { label: 'Normal', value: 'default', tokens: {} },
    {
      label: 'Snappy',
      value: 'snappy',
      tokens: durations(['70ms', '90ms', '120ms', '500ms', '200ms', '140ms']),
    },
  ],
}

const choices = [corners, typefaces, density, shadows, motion]

/** Which answer of a choice the theme holds, or nothing when it was set by hand. */
export function answerOf(theme: TTheme, choice: TChoice): string | undefined {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const held = [...names].filter((name) => theme.shared[name] !== undefined)

  return choice.options.find(
    (option) =>
      held.length === Object.keys(option.tokens).length &&
      held.every((name) => option.tokens[name] === theme.shared[name]),
  )?.value
}

/** The theme with another answer to one choice. */
export function withAnswer(theme: TTheme, choice: TChoice, value: string): TTheme {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const rest = Object.fromEntries(
    Object.entries(theme.shared).filter(([token]) => !names.has(token)),
  )
  const chosen = choice.options.find((option) => option.value === value)

  return { ...theme, shared: { ...rest, ...chosen?.tokens } }
}

/** `color` is the name of one of the accents, or any hex color that holds white text. */
function preset(name: string, color: string, answers: readonly [TChoice, string][]): TTheme {
  const colors = color.startsWith('#')
    ? customAccent(color)
    : (accents.find((item) => item.name === color)?.colors ?? { light: {}, dark: {} })
  const start: TTheme = { name, light: {}, dark: {}, shared: {} }

  return answers.reduce(
    (theme, [choice, value]) => withAnswer(theme, choice, value),
    withAccent(start, colors),
  )
}

export interface TCatalogTheme {
  theme: TTheme
  description: string
  tags: readonly string[]
}

function entry(description: string, tags: readonly string[], theme: TTheme): TCatalogTheme {
  return { description, tags, theme }
}

/** The themes the site offers. They are written here: there is nothing to upload to yet. */
export const catalog: readonly TCatalogTheme[] = [
  entry('The theme Frontier ships with.', ['Minimal'], preset('frontier', 'Ink', [])),
  entry(
    'A calm blue for products people keep open.',
    ['Minimal', 'Calm'],
    preset('ocean', 'Blue', []),
  ),
  entry(
    'Violet with generous corners.',
    ['Colorful', 'Soft'],
    preset('iris', 'Violet', [[corners, 'large']]),
  ),
  entry(
    'Flat, green, and a little square.',
    ['Minimal', 'Calm'],
    preset('forest', 'Green', [
      [corners, 'small'],
      [shadows, 'none'],
    ]),
  ),
  entry('Rose that answers quickly.', ['Colorful'], preset('rose', 'Rose', [[motion, 'snappy']])),
  entry(
    'Monospaced and tight, for tools.',
    ['Technical', 'Dense'],
    preset('terminal', 'Teal', [
      [corners, 'none'],
      [typefaces, 'mono'],
      [density, 'compact'],
    ]),
  ),
  entry(
    'Serif type and slow motion, for reading.',
    ['Editorial', 'Calm'],
    preset('paper', 'Amber', [
      [typefaces, 'serif'],
      [corners, 'small'],
      [motion, 'calm'],
    ]),
  ),
  entry(
    'Round, roomy, and bright.',
    ['Colorful', 'Soft'],
    preset('candy', '#a21caf', [
      [corners, 'large'],
      [density, 'roomy'],
    ]),
  ),
  entry(
    'Compact rows for screens full of data.',
    ['Dense', 'Technical'],
    preset('ledger', '#3730a3', [
      [typefaces, 'system'],
      [density, 'compact'],
      [corners, 'small'],
    ]),
  ),
  entry(
    'Warm orange with deep shadows.',
    ['Colorful'],
    preset('ember', '#c2410c', [[shadows, 'strong']]),
  ),
  entry(
    'Black and white with hard edges.',
    ['Minimal', 'Editorial'],
    preset('mono', 'Ink', [
      [corners, 'none'],
      [shadows, 'none'],
      [typefaces, 'system'],
    ]),
  ),
  entry(
    'Big targets and easy corners.',
    ['Soft', 'Calm'],
    preset('meadow', '#3f6212', [
      [density, 'roomy'],
      [corners, 'large'],
      [shadows, 'none'],
    ]),
  ),
]

export const presets: readonly TTheme[] = catalog.map(({ theme }) => theme)

/** The themes with the tag, if one is given, whose name, description or tags hold the words. */
export function findThemes(query: string, tag: string | null): readonly TCatalogTheme[] {
  const words = query.trim().toLowerCase()

  return catalog.filter(
    ({ theme, description, tags }) =>
      (tag === null || tags.includes(tag)) &&
      [theme.name, description, ...tags].join(' ').toLowerCase().includes(words),
  )
}

/** The themes that share the most tags with one, the catalogue order breaking ties. */
export function relatedThemes(name: string, limit = 3): readonly TCatalogTheme[] {
  const tags = catalog.find(({ theme }) => theme.name === name)?.tags ?? []
  const shared = (item: TCatalogTheme) => item.tags.filter((tag) => tags.includes(tag)).length

  return catalog
    .filter((item) => item.theme.name !== name && shared(item) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit)
}

/** A theme made of an answer to every choice, picked by `pick`, which gives a number below 1. */
export function shuffled(name: string, pick: () => number): TTheme {
  const one = <TItem>(items: readonly TItem[]) => items[Math.floor(pick() * items.length)]
  const start = withAccent(
    { name, light: {}, dark: {}, shared: {} },
    one(accents)?.colors ?? { light: {}, dark: {} },
  )

  return choices.reduce(
    (theme, choice) => withAnswer(theme, choice, one(choice.options)?.value ?? 'default'),
    start,
  )
}
