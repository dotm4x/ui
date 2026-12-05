import { DateRangePicker } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <DateRangePicker
        aria-label="Fecha en día laborable"
        isDateDisabled={(day) => day.getDay() === 0 || day.getDay() === 6}
        locale="es"
        placeholder="Elige un día laborable"
      />
      <DateRangePicker readOnly aria-label="Read only" placeholder="Read only" />
      <DateRangePicker disabled aria-label="Disabled" placeholder="Disabled" />
    </div>
  )
}
