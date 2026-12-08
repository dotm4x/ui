import { Disclosure } from '@dotm4x/ui'

export default function OpenByDefault() {
  return (
    <Disclosure title="Shipping details" defaultOpen>
      Orders ship within two business days.
    </Disclosure>
  )
}
