import { SegmentedControl } from '@rayscale/frontier'

export default function Default() {
  return (
    <SegmentedControl label="Period" defaultValue="week">
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl>
  )
}
