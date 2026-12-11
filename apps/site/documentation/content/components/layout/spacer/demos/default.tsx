import { Button, Inline, Spacer, Text } from '@dotm4x/ui'

export default function Default() {
  return (
    <Inline wrap={false} style={{ inlineSize: '100%' }}>
      <Text weight="semibold">Studio</Text>
      <Spacer />
      <Button variant="ghost">Help</Button>
      <Button>Share</Button>
    </Inline>
  )
}
