import { Button, Tooltip } from '@rayscale/frontier'

export default function Placement() {
  return (
    <>
      <Tooltip content="Above" side="top">
        <Button variant="outline">Top</Button>
      </Tooltip>
      <Tooltip content="Right" side="right">
        <Button variant="outline">Right</Button>
      </Tooltip>
      <Tooltip content="Below" side="bottom">
        <Button variant="outline">Bottom</Button>
      </Tooltip>
      <Tooltip content="Left" side="left">
        <Button variant="outline">Left</Button>
      </Tooltip>
    </>
  )
}
