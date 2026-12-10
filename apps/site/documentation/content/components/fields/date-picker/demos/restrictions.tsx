import { DatePicker, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <DatePicker
        aria-label="Weekday date"
        isDateDisabled={(day) => day.getDay() === 0 || day.getDay() === 6}
        locale="en-GB"
        placeholder="Pick a weekday"
      />
      <DatePicker readOnly aria-label="Read only" placeholder="Read only" />
      <DatePicker disabled aria-label="Disabled" placeholder="Disabled" />
    </Stack>
  )
}
