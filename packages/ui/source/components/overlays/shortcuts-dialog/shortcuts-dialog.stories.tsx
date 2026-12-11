import type { Meta, StoryObj } from '@storybook/react-vite'

import { ShortcutsDialog } from './shortcuts-dialog.js'

const meta = {
  title: 'Components/Shortcuts Dialog',
  component: ShortcutsDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof ShortcutsDialog>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: () => (
    <ShortcutsDialog>
      <ShortcutsDialog.Trigger>Shortcuts</ShortcutsDialog.Trigger>
      <ShortcutsDialog.Content
        groups={[{ title: 'General', shortcuts: [{ label: 'Search', keys: ['Ctrl', 'K'] }] }]}
      />
    </ShortcutsDialog>
  ),
}
