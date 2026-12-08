import { DatePicker } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <>
      <DatePicker aria-label="Disabled" disabled />
      <DatePicker aria-label="Read only" readOnly defaultValue={new Date(2025, 2, 14)} />
    </>
  )
}
