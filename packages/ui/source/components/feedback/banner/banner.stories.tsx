import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Info, Sparkles, TriangleAlert } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'

import { Banner } from './index.js'

const meta = {
  title: 'Components/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A message across the top of a page, such as maintenance, a trial that ends, or an offer.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(48rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: { variant: 'neutral', dismissible: true },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
  },
} satisfies Meta<typeof Banner>

export default meta

type StoryCase = StoryObj<typeof meta>

function Reopen(props: React.ComponentProps<typeof Banner>) {
  const [open, setOpen] = useState(true)

  return open ? (
    <Banner {...props} open={open} onOpenChange={setOpen} />
  ) : (
    <Button
      variant="outline"
      onClick={() => {
        setOpen(true)
      }}
    >
      Show the banner again
    </Button>
  )
}

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'An announcement that can be closed.' } } },
  render: (args) => (
    <Reopen {...args} icon={<Sparkles />} actions={<a href="#top">See what is new</a>}>
      dotm4x/ui now has media players.
    </Reopen>
  ),
}

export const Tones: StoryCase = {
  args: { dismissible: false },
  parameters: { docs: { description: { story: 'Tones that say how much it matters.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-3)' }}>
      <Banner variant="info" icon={<Info />}>
        Maintenance is planned for Sunday.
      </Banner>
      <Banner variant="success" icon={<Sparkles />}>
        Your plan was upgraded.
      </Banner>
      <Banner
        variant="warning"
        icon={<TriangleAlert />}
        actions={<a href="#top">Upgrade</a>}
        dismissible
      >
        Your trial ends in 3 days.
      </Banner>
      <Banner variant="danger" icon={<TriangleAlert />}>
        A payment failed.
      </Banner>
    </div>
  ),
}
