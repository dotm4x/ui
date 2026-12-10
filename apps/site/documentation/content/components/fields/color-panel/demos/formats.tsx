import { ColorPanel, Stack } from '@dotm4x/ui'

const formats = ['hex', 'rgb', 'hsl', 'oklch'] as const

export default function Formats() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Stack style={{ width: '18rem' }}>
        <ColorPanel.Area />
        {formats.map((format) => (
          <ColorPanel.Input key={format} format={format} label={format} />
        ))}
      </Stack>
    </ColorPanel>
  )
}
