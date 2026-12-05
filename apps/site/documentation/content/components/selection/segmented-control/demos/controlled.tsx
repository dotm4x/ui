import { SegmentedControl } from '@rayscale/frontier'
import { useState } from 'react'

type View = 'list' | 'board'

const options: { label: string; value: View }[] = [
  { label: 'List', value: 'list' },
  { label: 'Board', value: 'board' },
]

export default function Controlled() {
  const [view, setView] = useState<View>('list')

  return (
    <>
      <SegmentedControl label="Layout" options={options} value={view} onValueChange={setView} />
      <p>Showing the {view} view.</p>
    </>
  )
}
