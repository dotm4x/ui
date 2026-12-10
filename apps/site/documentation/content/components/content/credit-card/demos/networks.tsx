import { CreditCard, type CreditCardBrand, Inline } from '@dotm4x/ui'

const brands: readonly CreditCardBrand[] = [
  'visa',
  'mastercard',
  'amex',
  'discover',
  'jcb',
  'unionpay',
  'diners',
  'maestro',
  'generic',
]

export default function Networks() {
  return (
    <Inline gap={4}>
      {brands.map((brand) => (
        <CreditCard key={brand} brand={brand} size="small" contactless={false} />
      ))}
    </Inline>
  )
}
