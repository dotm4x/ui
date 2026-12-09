import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'

import { ContributorList } from '../../../source/components/contributors/contributor-list.tsx'

afterEach(cleanup)

it('links each person to their profile, with their name and how much they did', () => {
  render(
    <ContributorList
      people={[
        {
          login: 'ada',
          avatar: 'https://example.test/a?v=4',
          url: 'https://github.com/ada',
          contributions: 12,
        },
        {
          login: 'bo',
          avatar: 'https://example.test/b?v=4',
          url: 'https://github.com/bo',
          contributions: 1,
        },
      ]}
    />,
  )

  expect(screen.getByRole('link', { name: /ada/ })).toHaveAttribute(
    'href',
    'https://github.com/ada',
  )
  expect(screen.getByText('12 commits')).toBeInTheDocument()
  expect(screen.getByText('1 commit')).toBeInTheDocument()
})
