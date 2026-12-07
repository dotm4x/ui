import { SegmentedControl } from '@rayscale/frontier'

const periods = (
  <>
    <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
    <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
    <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
  </>
)

export default function Sizes() {
  return (
    <>
      <SegmentedControl aria-label="Small" defaultValue="day" size="small">
        {periods}
      </SegmentedControl>
      <SegmentedControl aria-label="Medium" defaultValue="day" size="medium">
        {periods}
      </SegmentedControl>
      <SegmentedControl aria-label="Large" defaultValue="day" size="large">
        {periods}
      </SegmentedControl>
    </>
  )
}
