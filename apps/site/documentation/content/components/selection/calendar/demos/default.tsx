import { Calendar } from '@dotm4x/ui'

export default function Default() {
  return <Calendar defaultMonth={new Date(2025, 2, 1)} locale="en-US" />
}
