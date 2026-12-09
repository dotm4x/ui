import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Character } from '../../../../../source/components/content/avatar/character/character.js'
import * as expressions from '../../../../../source/components/content/avatar/character/expressions.js'

afterEach(cleanup)

describe('expressions', () => {
  it.each(['Laughing', 'Crying', 'Sleeping', 'Starstruck', 'Bored', 'Dizzy', 'Confused'] as const)(
    'draws %s with a name for those who do not see it',
    (name) => {
      const { container } = render(<Character seed="Ada" expression={expressions[name]} />)

      expect(container.querySelector('svg')).toHaveAccessibleName(name)
    },
  )
})
