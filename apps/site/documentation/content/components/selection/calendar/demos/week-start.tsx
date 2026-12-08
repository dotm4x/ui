import { Calendar } from '@dotm4x/ui'

export default function WeekStart() {
  return <Calendar defaultMonth={new Date(2025, 2, 1)} weekStartsOn={1} locale="en-US" />
}
