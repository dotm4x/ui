import type { Meta, StoryObj } from '@storybook/react-vite'

import { AboutDialog } from './about-dialog.js'

const meta = {
  title: 'Components/About Dialog',
  component: AboutDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof AboutDialog>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: () => (
    <AboutDialog>
      <AboutDialog.Trigger>About</AboutDialog.Trigger>
      <AboutDialog.Content
        copyright="© 2026 Ada Lovelace"
        credits={[{ title: 'Design', people: ['Ada Lovelace'] }]}
        debugInfo="Version 1.2.0"
        developer="Ada Lovelace"
        license="MIT"
        name="Notes"
        version="1.2.0"
        website="https://example.com"
      />
    </AboutDialog>
  ),
}
