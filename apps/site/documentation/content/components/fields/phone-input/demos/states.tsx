import { PhoneInput } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
      <PhoneInput defaultValue="+5255" error="Enter the whole number." label="Phone" />
      <PhoneInput readOnly defaultValue="+525512345678" label="Account phone" />
      <PhoneInput disabled label="Fax" />
    </div>
  )
}
