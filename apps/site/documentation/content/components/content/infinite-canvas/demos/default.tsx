import { Button, Card, InfiniteCanvas } from '@dotm4x/ui'

export default function Default() {
  return (
    <InfiniteCanvas style={{ height: '22rem' }}>
      <InfiniteCanvas.Background />
      <InfiniteCanvas.Content>
        <Card style={{ margin: '2rem', padding: '1.5rem' }}>
          <Button>Still a button</Button>
        </Card>
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls />
    </InfiniteCanvas>
  )
}
