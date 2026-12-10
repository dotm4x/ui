import type { Theme } from './theme.ts'

function accent(light: string, dark: string, onDark: string): Pick<Theme, 'dark' | 'light'> {
  const set = (color: string, on: string, toward: string) => ({
    '--m4x-color-primary': color,
    '--m4x-color-on-primary': on,
    '--m4x-color-primary-hover': `color-mix(in srgb, ${color}, ${toward} 12%)`,
    '--m4x-color-primary-active': `color-mix(in srgb, ${color}, ${toward} 24%)`,
    '--m4x-color-focus': color,
  })

  return { light: set(light, '#ffffff', 'black'), dark: set(dark, onDark, 'white') }
}

export interface Accent {
  name: string
  swatch: string
  colors: Pick<Theme, 'dark' | 'light'>
}

export const accents: readonly Accent[] = [
  { name: 'Ink', swatch: '#171717', colors: { light: {}, dark: {} } },
  { name: 'Blue', swatch: '#1d4ed8', colors: accent('#1d4ed8', '#7ab0ff', '#0b1220') },
  { name: 'Violet', swatch: '#6d28d9', colors: accent('#6d28d9', '#b794ff', '#170b2e') },
  { name: 'Teal', swatch: '#0f766e', colors: accent('#0f766e', '#5eead4', '#031412') },
  { name: 'Green', swatch: '#166534', colors: accent('#166534', '#6fdc98', '#06180d') },
  { name: 'Rose', swatch: '#be123c', colors: accent('#be123c', '#ff8aa2', '#2a0610') },
  { name: 'Amber', swatch: '#92400e', colors: accent('#92400e', '#fbbf5b', '#241403') },
]

/** An accent of any color the visitor picks. */
export function customAccent(color: string): Pick<Theme, 'dark' | 'light'> {
  return accent(color, `color-mix(in srgb, ${color}, white 45%)`, '#0b0b0b')
}

const accentTokens = Object.keys(accents[1]?.colors.light ?? {})

/** The theme with another accent, keeping every other choice. */
export function withAccent(theme: Theme, colors: Pick<Theme, 'dark' | 'light'>): Theme {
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
    names.map((name, index) => [`--m4x-${prefix}-${name}`, values[index] ?? '0']),
  )
}

const radii = (values: readonly string[]) =>
  scale('radius', ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'], values)
const heights = (values: readonly string[]) =>
  scale('control-size', ['small', 'medium', 'large'], values)
const durations = (values: readonly string[]) =>
  scale(
    'duration',
    [
      'fast',
      'base',
      'medium',
      'slow',
      'enter',
      'exit',
      'loop-quick',
      'loop-steady',
      'loop-slow',
      'loop-ambient',
    ],
    values,
  )

/** A quick choice: the variables each of its answers sets. An empty answer is dotm4x/ui's own. */
export interface Choice {
  label: string
  options: readonly { label: string; value: string; tokens: { [token: string]: string } }[]
}

export const corners: Choice = {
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

export const typefaces: Choice = {
  label: 'Typeface',
  options: [
    { label: 'Geist', value: 'default', tokens: {} },
    {
      label: 'System',
      value: 'system',
      tokens: { '--m4x-font-family': 'system-ui, sans-serif' },
    },
    {
      label: 'Serif',
      value: 'serif',
      tokens: { '--m4x-font-family': "'Iowan Old Style', Georgia, serif" },
    },
    {
      label: 'Mono',
      value: 'mono',
      tokens: { '--m4x-font-family': 'var(--m4x-font-family-mono)' },
    },
  ],
}

export const density: Choice = {
  label: 'Density',
  options: [
    { label: 'Compact', value: 'compact', tokens: heights(['1.5rem', '1.75rem', '2rem']) },
    { label: 'Normal', value: 'default', tokens: {} },
    { label: 'Roomy', value: 'roomy', tokens: heights(['2rem', '2.5rem', '2.75rem']) },
  ],
}

export const shadows: Choice = {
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
          '0 2px 4px var(--m4x-color-shadow-strong)',
          '0 6px 16px var(--m4x-color-shadow-strong)',
          '0 16px 40px var(--m4x-color-shadow-strong)',
        ],
      ),
    },
  ],
}

export const motion: Choice = {
  label: 'Motion',
  options: [
    {
      label: 'Calm',
      value: 'calm',
      tokens: durations([
        '200ms',
        '260ms',
        '320ms',
        '1200ms',
        '560ms',
        '380ms',
        '1200ms',
        '3000ms',
        '6000ms',
        '8400ms',
      ]),
    },
    { label: 'Normal', value: 'default', tokens: {} },
    {
      label: 'Snappy',
      value: 'snappy',
      tokens: durations([
        '70ms',
        '90ms',
        '120ms',
        '500ms',
        '200ms',
        '140ms',
        '700ms',
        '1500ms',
        '3000ms',
        '4000ms',
      ]),
    },
  ],
}

const choices = [corners, typefaces, density, shadows, motion]

/** Which answer of a choice the theme holds, or nothing when it was set by hand. */
export function answerOf(theme: Theme, choice: Choice): string | undefined {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const held = [...names].filter((name) => theme.shared[name] !== undefined)

  return choice.options.find(
    (option) =>
      held.length === Object.keys(option.tokens).length &&
      held.every((name) => option.tokens[name] === theme.shared[name]),
  )?.value
}

/** The theme with another answer to one choice. */
export function withAnswer(theme: Theme, choice: Choice, value: string): Theme {
  const names = new Set(choice.options.flatMap((option) => Object.keys(option.tokens)))
  const rest = Object.fromEntries(
    Object.entries(theme.shared).filter(([token]) => !names.has(token)),
  )
  const chosen = choice.options.find((option) => option.value === value)

  return { ...theme, shared: { ...rest, ...chosen?.tokens } }
}

/** `color` is the name of one of the accents, or any hex color that holds white text. */
function preset(name: string, color: string, answers: readonly [Choice, string][]): Theme {
  const colors = color.startsWith('#')
    ? customAccent(color)
    : (accents.find((item) => item.name === color)?.colors ?? { light: {}, dark: {} })
  const start: Theme = { name, light: {}, dark: {}, shared: {} }

  return answers.reduce(
    (theme, [choice, value]) => withAnswer(theme, choice, value),
    withAccent(start, colors),
  )
}

export interface CatalogTheme {
  theme: Theme
  description: string
  tags: readonly string[]
}

function entry(description: string, tags: readonly string[], theme: Theme): CatalogTheme {
  return { description, tags, theme }
}

/** Neutral grays for light mode, dotm4x/ui's own; true black for dark mode, not gray. */
const mono: Theme = {
  name: 'mono',
  light: {
    '--m4x-color-primary': '#262626',
    '--m4x-color-on-primary': '#fafafa',
    '--m4x-color-primary-hover': '#3a3a3a',
    '--m4x-color-primary-active': '#4a4a4a',
    '--m4x-color-secondary': '#f5f5f5',
    '--m4x-color-on-secondary': '#262626',
    '--m4x-color-secondary-hover': '#efefef',
    '--m4x-color-secondary-active': '#e8e8e8',
    '--m4x-color-background': '#fafafa',
    '--m4x-color-surface': '#ffffff',
    '--m4x-color-surface-raised': '#ffffff',
    '--m4x-color-surface-floating': '#ffffff',
    '--m4x-color-surface-sunken': '#f7f7f7',
    '--m4x-color-surface-hover': '#f5f5f5',
    '--m4x-color-surface-active': '#ececec',
    '--m4x-color-surface-highlight': '#f2f2f2',
    '--m4x-color-text': '#262626',
    '--m4x-color-text-muted': '#686868',
    '--m4x-color-text-subtle': '#737373',
    '--m4x-color-text-inverse': '#ffffff',
    '--m4x-color-border': 'rgb(0 0 0 / 8%)',
    '--m4x-color-border-strong': 'rgb(0 0 0 / 13%)',
    '--m4x-color-border-subtle': 'rgb(0 0 0 / 5%)',
    '--m4x-color-border-disabled': '#e5e5e5',
    '--m4x-color-focus': '#171717',
    '--m4x-color-disabled': '#f5f5f5',
  },
  dark: {
    '--m4x-color-primary': '#ededed',
    '--m4x-color-on-primary': '#0a0a0a',
    '--m4x-color-primary-hover': '#d4d4d4',
    '--m4x-color-primary-active': '#bdbdbd',
    '--m4x-color-secondary': '#1a1a1a',
    '--m4x-color-on-secondary': '#ededed',
    '--m4x-color-secondary-hover': '#262626',
    '--m4x-color-secondary-active': '#2e2e2e',
    '--m4x-color-background': '#000000',
    '--m4x-color-surface': '#000000',
    '--m4x-color-surface-raised': '#0a0a0a',
    '--m4x-color-surface-floating': '#0a0a0a',
    '--m4x-color-surface-sunken': '#000000',
    '--m4x-color-surface-hover': '#111111',
    '--m4x-color-surface-active': '#1a1a1a',
    '--m4x-color-surface-highlight': '#1f1f1f',
    '--m4x-color-text': '#ededed',
    '--m4x-color-text-muted': '#a1a1a1',
    '--m4x-color-text-subtle': '#8f8f8f',
    '--m4x-color-text-inverse': '#0a0a0a',
    '--m4x-color-border': '#262626',
    '--m4x-color-border-strong': '#3a3a3a',
    '--m4x-color-border-subtle': '#171717',
    '--m4x-color-border-disabled': '#1f1f1f',
    '--m4x-color-focus': '#0070f3',
    '--m4x-color-disabled': '#111111',
  },
  shared: {},
}

/** The themes the site offers. They are written here: there is nothing to upload to yet. */
export const catalog: readonly CatalogTheme[] = [
  entry('The theme dotm4x/ui ships with.', ['Minimal'], preset('default', 'Ink', [])),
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
  entry('Neutral grays in light mode, and true black in dark.', ['Minimal', 'Calm'], mono),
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

export const presets: readonly Theme[] = catalog.map(({ theme }) => theme)

/** The themes with the tag, if one is given, whose name, description or tags hold the words. */
export function findThemes(query: string, tag: string | null): readonly CatalogTheme[] {
  const words = query.trim().toLowerCase()

  return catalog.filter(
    ({ theme, description, tags }) =>
      (tag === null || tags.includes(tag)) &&
      [theme.name, description, ...tags].join(' ').toLowerCase().includes(words),
  )
}

/** The themes that share the most tags with one, the catalogue order breaking ties. */
export function relatedThemes(name: string, limit = 3): readonly CatalogTheme[] {
  const tags = catalog.find(({ theme }) => theme.name === name)?.tags ?? []
  const shared = (item: CatalogTheme) => item.tags.filter((tag) => tags.includes(tag)).length

  return catalog
    .filter((item) => item.theme.name !== name && shared(item) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit)
}

/** A theme made of an answer to every choice, picked by `pick`, which gives a number below 1. */
export function shuffled(name: string, pick: () => number): Theme {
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
