import { ColorPanel, Stack } from '@dotm4x/ui'

const colors = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#22c55e',
  '#14b8a6',
  '#2563eb',
  '#9333ea',
  '#db2777',
]

export default function Swatches() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Stack style={{ width: '16rem' }}>
        <ColorPanel.Swatches colors={colors} />
        <ColorPanel.Input label="Color" />
      </Stack>
    </ColorPanel>
  )
}
