import { Button, ColorPanel, Popover } from '@rayscale/frontier'

export default function PopoverDemo() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Popover>
        <Popover.Trigger>
          <Button variant="outline">
            <ColorPanel.Preview size="small" />
            Pick a color
          </Button>
        </Popover.Trigger>
        <Popover.Content align="start">
          <div style={{ display: 'grid', gap: '1rem' }}>
            <ColorPanel.Area />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ColorPanel.EyeDropper />
              <ColorPanel.Slider channel="hue" />
            </div>
            <ColorPanel.Input label="Color" />
          </div>
        </Popover.Content>
      </Popover>
    </ColorPanel>
  )
}
