import type { Meta, StoryObj } from '@storybook/react-vite'

import { CopyButton } from './copy-button.js'

const meta = {
  title: 'Components/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    showLabel: { control: 'boolean' },
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
    },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
  },
  args: {
    value: 'pnpm add @rayscale/frontier',
    label: 'Copy',
    copiedLabel: 'Copied',
    showLabel: true,
    size: 'small',
    variant: 'ghost',
  },
} satisfies Meta<typeof CopyButton>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the default example of the copy button.' } } },
}

export const IconOnly: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Icon-only buttons keep an accessible name that changes to Copied.',
      },
    },
  },
  args: {
    showLabel: false,
  },
}

export const CustomLabels: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Labels can be localized without changing the component.',
      },
    },
  },
  args: {
    label: 'Copiar',
    copiedLabel: 'Copiado',
  },
}

export const Outline: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the outline example of the copy button.' } } },
  args: {
    size: 'medium',
    variant: 'outline',
  },
}
