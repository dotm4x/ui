import { PhoneInput } from '@dotm4x/ui'

export default function Demo() {
  return (
    <PhoneInput countries={['MX', 'US', 'CA']} defaultCountry="MX" label="Teléfono" locale="es" />
  )
}
