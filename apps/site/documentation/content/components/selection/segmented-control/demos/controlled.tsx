import { Paragraph, SegmentedControl } from '@dotm4x/ui'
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
      <Paragraph>Showing the {view} view.</Paragraph>
    </>
  )
}
