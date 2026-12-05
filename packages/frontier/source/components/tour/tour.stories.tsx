import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Button } from '../button/button.js'
import { Input } from '../input/input.js'

import { Tour, type TourStep } from './tour.js'

const steps: readonly TourStep[] = [
  { title: 'Welcome', description: 'A short walk through this page. It takes a minute.' },
  {
    target: '#tour-search',
    title: 'Find anything',
    description: 'Search by name, tag, or person.',
  },
  {
    target: '#tour-create',
    title: 'Start something',
    description: 'Make a new project here.',
    side: 'right',
  },
  {
    target: '#tour-help',
    title: 'Ask for help',
    description: 'You can see this tour again from here.',
    side: 'top',
    align: 'end',
  },
]

function Example(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-12)', justifyItems: 'start' }}>
      <div id="tour-search" style={{ inlineSize: 'min(20rem, 100%)' }}>
        <Input label="Search" placeholder="Search projects" />
      </div>
      <Button id="tour-create">New project</Button>
      <Button
        id="tour-help"
        style={{ justifySelf: 'end' }}
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
      >
        Take the tour
      </Button>
      <Tour open={open} steps={steps} onOpenChange={setOpen} />
    </div>
  )
}

const meta = {
  title: 'Components/Tour',
  component: Tour,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A guided walk through the page: it lights up one element at a time and explains it in a card.',
      },
    },
  },
  args: { steps },
} satisfies Meta<typeof Tour>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = { render: () => <Example /> }
