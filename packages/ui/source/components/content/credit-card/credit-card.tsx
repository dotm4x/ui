import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Inline } from '../../layout/inline/index.js'

import { detectCreditCardBrand } from './helpers/detect-brand.js'
import { formatCardNumber, getLastDigits } from './helpers/format-number.js'
import { messages } from './messages.js'
import { BrandLogo } from './parts/brand-logo.js'
import { ContactlessIcon } from './parts/contactless-icon.js'
import type { CreditCardBrand, CreditCardProps } from './types.js'

import './credit-card.css'

export { detectCreditCardBrand } from './helpers/detect-brand.js'
export type {
  CreditCardBrand,
  CreditCardProps,
  CreditCardSize,
  CreditCardVariant,
} from './types.js'

const brandNames = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  discover: 'Discover',
  jcb: 'JCB',
  unionpay: 'UnionPay',
  diners: 'Diners Club',
  maestro: 'Maestro',
  generic: 'Credit',
} as const satisfies { [TBrand in CreditCardBrand]: string }

/**
 * Renders the face of a payment card: issuer, network logo, number, holder,
 * and expiry. It is a display only and never handles a full card number
 * beyond printing it, so it is masked unless `masked` is `false`.
 */
export const CreditCard = forwardRef<HTMLDivElement, CreditCardProps>(function CreditCard(
  {
    accent,
    brand = 'auto',
    className,
    contactless = true,
    expiry,
    holder,
    issuer,
    logo,
    masked = true,
    monochrome = false,
    number = '',
    size = 'medium',
    style,
    variant = 'primary',
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const resolvedBrand = brand === 'auto' ? detectCreditCardBrand(number) : brand
  const lastDigits = getLastDigits(number)
  const label = lastDigits
    ? `${brandNames[resolvedBrand]} card ending in ${lastDigits}`
    : `${brandNames[resolvedBrand]} card`
  const accentStyle: (CSSProperties & CssCustomProperties) | undefined =
    accent === undefined ? undefined : { '--_credit-card-accent': accent }
  const classes = classNames(
    'm4x-credit-card',
    `m4x-credit-card--${variant}`,
    `m4x-credit-card--${size}`,
    accent !== undefined && 'm4x-credit-card--accent',
    className,
  )

  return (
    <div
      role="group"
      aria-label={label}
      {...props}
      ref={ref}
      className={classes}
      style={{ ...accentStyle, ...style }}
    >
      <div className="m4x-credit-card__body">
        <div className="m4x-credit-card__top">
          <span className="m4x-credit-card__issuer">{issuer}</span>
          {contactless && <ContactlessIcon />}
        </div>
        <Inline gap={3} align="end" justify="between" wrap={false}>
          <div className="m4x-credit-card__details">
            {(holder ?? expiry) !== undefined && (
              <div className="m4x-credit-card__meta">
                <span className="m4x-credit-card__holder">{holder}</span>
                <span className="m4x-credit-card__expiry">{expiry}</span>
              </div>
            )}
            {number &&
              (masked ? (
                <span
                  className="m4x-credit-card__number"
                  role="img"
                  aria-label={text.endingIn(lastDigits)}
                >
                  {formatCardNumber(number, resolvedBrand, true)}
                </span>
              ) : (
                <span className="m4x-credit-card__number">
                  {formatCardNumber(number, resolvedBrand, false)}
                </span>
              ))}
          </div>
          <span className="m4x-credit-card__brand" data-monochrome={monochrome ? '' : undefined}>
            {logo ?? <BrandLogo brand={resolvedBrand} monochrome={monochrome} />}
          </span>
        </Inline>
      </div>
    </div>
  )
})
