import { Button, ColorPanel, Inline, Popover, Stack } from '@dotm4x/ui'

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
          <Stack>
            <ColorPanel.Area />
            <Inline>
              <ColorPanel.EyeDropper />
              <ColorPanel.Slider channel="hue" />
            </Inline>
            <ColorPanel.Input label="Color" />
          </Stack>
        </Popover.Content>
      </Popover>
    </ColorPanel>
  )
}
