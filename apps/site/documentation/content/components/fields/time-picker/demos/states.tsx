import { TimePicker } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <TimePicker aria-label="Hora" format="12h" locale="es" placeholder="Elige la hora" />
      <TimePicker readOnly aria-label="Read only" defaultValue="09:30" />
      <TimePicker disabled aria-label="Disabled" />
    </div>
  )
}
