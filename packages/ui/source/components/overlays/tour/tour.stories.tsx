import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Button } from '../../actions/button/button.js'
import { Input } from '../../fields/input/input.js'

import { Tour } from './tour.js'

const steps = (
  <>
    <Tour.Step title="Welcome">A short walk through this page. It takes a minute.</Tour.Step>
    <Tour.Step target="#tour-search" title="Find anything">
      Search by name, tag, or person.
    </Tour.Step>
    <Tour.Step side="right" target="#tour-create" title="Start something">
      Make a new project here.
    </Tour.Step>
    <Tour.Step align="end" side="top" target="#tour-help" title="Ask for help">
      You can see this tour again from here.
    </Tour.Step>
  </>
)

function Example(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-12)', justifyItems: 'start' }}>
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
      <Tour open={open} onOpenChange={setOpen}>
        {steps}
      </Tour>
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
  args: { children: steps },
} satisfies Meta<typeof Tour>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = { render: () => <Example /> }
