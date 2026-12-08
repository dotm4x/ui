import { CreditCard } from '@dotm4x/ui'

export default function CustomLogo() {
  return (
    <CreditCard
      brand="generic"
      logo={<strong>Local Pay</strong>}
      issuer="dotm4x/ui."
      number="9999 0000 1111 2222"
      holder="Olivia Rhye"
      expiry="06/28"
    />
  )
}
