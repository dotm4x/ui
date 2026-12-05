import { PhoneInput } from '@rayscale/frontier'

export default function Demo() {
  return (
    <PhoneInput countries={['MX', 'US', 'CA']} defaultCountry="MX" label="Teléfono" locale="es" />
  )
}
