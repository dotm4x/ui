import type { Meta, StoryObj } from '@storybook/react-vite'

import { WelcomeDialog } from './welcome-dialog.js'

const meta = {
  title: 'Components/Welcome Dialog',
  component: WelcomeDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof WelcomeDialog>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: () => (
    <WelcomeDialog>
      <WelcomeDialog.Trigger>Show the welcome</WelcomeDialog.Trigger>
      <WelcomeDialog.Content>
        <WelcomeDialog.Step title="Welcome to Notes">Write and keep ideas.</WelcomeDialog.Step>
        <WelcomeDialog.Step title="Stay in order">Folders hold related notes.</WelcomeDialog.Step>
      </WelcomeDialog.Content>
    </WelcomeDialog>
  ),
}
