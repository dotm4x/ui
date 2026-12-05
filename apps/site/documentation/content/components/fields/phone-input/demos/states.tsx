import { PhoneInput } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <PhoneInput defaultValue="+5255" error="Enter the whole number." label="Phone" />
      <PhoneInput readOnly defaultValue="+525512345678" label="Account phone" />
      <PhoneInput disabled label="Fax" />
    </div>
  )
}
