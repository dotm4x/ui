import { ColorPanel, Grid, Stack } from '@dotm4x/ui'

const channels = ['red', 'green', 'blue'] as const

export default function Channels() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Stack style={{ width: '18rem' }}>
        {channels.map((channel) => (
          <Grid key={channel} style={{ gridTemplateColumns: '1fr 5rem' }}>
            <ColorPanel.Slider channel={channel} />
            <ColorPanel.Input channel={channel} />
          </Grid>
        ))}
      </Stack>
    </ColorPanel>
  )
}
