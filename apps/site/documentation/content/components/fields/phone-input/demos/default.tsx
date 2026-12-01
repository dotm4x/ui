import { PhoneInput } from '@rayscale/frontier'

export default function Default() {
  return <PhoneInput label="Phone" preferredCountries={['US', 'MX', 'ES']} />
}
