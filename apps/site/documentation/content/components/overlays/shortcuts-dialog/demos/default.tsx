import { ShortcutsDialog } from '@dotm4x/ui'

const groups = [
  {
    title: 'General',
    shortcuts: [
      { label: 'Search', keys: ['Ctrl', 'K'] },
      { label: 'Open preferences', keys: ['Ctrl', ','] },
      { label: 'Show shortcuts', keys: ['?'] },
    ],
  },
  {
    title: 'Editing',
    shortcuts: [
      { label: 'Undo', keys: ['Ctrl', 'Z'] },
      { label: 'Redo', keys: ['Ctrl', 'Shift', 'Z'] },
      { label: 'Save', keys: ['Ctrl', 'S'] },
    ],
  },
  {
    title: 'Navigation',
    shortcuts: [
      { label: 'Next tab', keys: ['Ctrl', 'Tab'] },
      { label: 'Close tab', keys: ['Ctrl', 'W'] },
    ],
  },
]

export default function Default() {
  return (
    <ShortcutsDialog>
      <ShortcutsDialog.Trigger variant="outline">Keyboard shortcuts</ShortcutsDialog.Trigger>
      <ShortcutsDialog.Content groups={groups} />
    </ShortcutsDialog>
  )
}
