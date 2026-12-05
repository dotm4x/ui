import { SegmentedControl } from '@rayscale/frontier'
import { useState } from 'react'

type View = 'list' | 'board'

export default function Controlled() {
  const [view, setView] = useState<View>('list')

  return (
    <>
      <SegmentedControl label="Layout" value={view} onValueChange={setView}>
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
        <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
      </SegmentedControl>
      <p>Showing the {view} view.</p>
    </>
  )
}
