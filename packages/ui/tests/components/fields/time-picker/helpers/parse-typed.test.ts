import { describe, expect, it } from 'vitest'

import { parseTyped } from '../../../../../source/components/fields/time-picker/helpers/parse-typed.js'

describe('parseTyped', () => {
  it('reads the usual ways of writing a time', () => {
    const read = (text: string) => parseTyped(text, '24h', { am: 'a. m.', pm: 'p. m.' })

    expect(['930', '9:30', '14.30', '2:30 pm', '12am', '2:30 p. m.'].map(read)).toEqual([
      570, 570, 870, 870, 0, 870,
    ])
    expect(['', '25:00', '9:75', '13 pm', 'noon'].map(read)).toEqual(Array(5).fill(undefined))
  })
})
