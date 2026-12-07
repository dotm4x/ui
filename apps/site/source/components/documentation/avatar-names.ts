import { faker } from '@faker-js/faker/locale/en'

// The easter egg: names the random button can land on.
export const firstNames = [
  'Grace',
  'Lydia',
  'Drake',
  'Kyle',
  'Jimmy',
  'Dexter',
  'Linus',
  'Juan',
  'Jessica',
  'Lucia',
  'Jason',
  'Marie',
  'Axel',
  'Theo',
  'Max',
  'Zoe',
  'Niska',
  'Arthur',
]

export const lastNames = ['Hyde', 'Butler', 'Morgan']

const pick = (names: readonly string[]): string =>
  names[Math.floor(Math.random() * names.length)] ?? ''

/** How often each half comes from the easter egg instead of the library. */
const eggShare = 0.25

const first = (): string => (Math.random() < eggShare ? pick(firstNames) : faker.person.firstName())
const last = (): string => (Math.random() < eggShare ? pick(lastNames) : faker.person.lastName())

/**
 * A full name other than the current one. Each half is drawn on its own, so the easter egg mixes
 * with the real names: Arthur with any last name, or any first name with Morgan.
 */
export function randomName(current: string): string {
  const name = `${first()} ${last()}`

  return name === current ? randomName(current) : name
}
