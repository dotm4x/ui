import { CreditCard } from '@dotm4x/ui'

export default function Monochrome() {
  return (
    <CreditCard
      monochrome
      issuer="dotm4x/ui."
      number="5555 5555 5555 4444"
      holder="Olivia Rhye"
      expiry="06/28"
    />
  )
}
