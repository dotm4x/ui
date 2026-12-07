import { CalendarDays, Clock, LayoutGrid, SegmentedControl } from '@rayscale/frontier'

export default function WithIcons() {
  return (
    <SegmentedControl label="View" defaultValue="grid">
      <SegmentedControl.Item icon={<LayoutGrid aria-hidden="true" />} value="grid">
        Grid
      </SegmentedControl.Item>
      <SegmentedControl.Item icon={<CalendarDays aria-hidden="true" />} value="calendar">
        Calendar
      </SegmentedControl.Item>
      <SegmentedControl.Item icon={<Clock aria-hidden="true" />} value="timeline">
        Timeline
      </SegmentedControl.Item>
    </SegmentedControl>
  )
}
