import { Smile, Tabs } from '@rayscale/frontier'

export default function Icons() {
  return (
    <Tabs defaultValue="happy">
      <Tabs.List aria-label="Mood">
        <Tabs.Trigger aria-label="Happy" value="happy">
          😀
        </Tabs.Trigger>
        <Tabs.Trigger aria-label="Party" value="party">
          🎉
        </Tabs.Trigger>
        <Tabs.Trigger aria-label="Face" value="face">
          <Smile aria-hidden="true" />
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="happy">Happy</Tabs.Content>
      <Tabs.Content value="party">Party</Tabs.Content>
      <Tabs.Content value="face">Face</Tabs.Content>
    </Tabs>
  )
}
