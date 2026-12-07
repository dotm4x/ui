import { Button, Card, InfiniteCanvas, useInfiniteCanvas } from '@rayscale/frontier'

function Half() {
  const { zoomTo } = useInfiniteCanvas()

  return (
    <Button
      size="small"
      variant="ghost"
      onClick={() => {
        zoomTo(0.5)
      }}
    >
      Half
    </Button>
  )
}

export default function Controls() {
  return (
    <InfiniteCanvas.Root fitOnMount style={{ height: '22rem' }}>
      <InfiniteCanvas.Background variant="grid" />
      <InfiniteCanvas.Content>
        <Card style={{ width: '50rem', padding: '2rem' }}>A wide board</Card>
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls position="top-left">
        <Half />
      </InfiniteCanvas.Controls>
    </InfiniteCanvas.Root>
  )
}
