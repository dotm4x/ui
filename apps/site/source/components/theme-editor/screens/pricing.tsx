'use client'

import { Button, Check, Switch } from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

const plans = [
  {
    name: 'Free',
    price: 0,
    action: 'Get started',
    features: ['Unlimited members', '2 teams', '250 tasks', 'Basic automations'],
  },
  {
    name: 'Basic',
    price: 10,
    action: 'Get started',
    features: ['Everything in Free', '5 teams', 'Unlimited tasks', 'File uploads', 'Admin roles'],
  },
  {
    name: 'Business',
    price: 16,
    action: 'Start trial',
    features: ['Everything in Basic', 'Unlimited teams', 'Private teams', 'Insights', 'Guests'],
  },
  {
    name: 'Enterprise',
    price: null,
    action: 'Contact sales',
    features: ['Everything in Business', 'SAML and SCIM', 'Audit log', 'Priority support'],
  },
]

export function Pricing(): ReactElement {
  const [yearly, setYearly] = useState(true)

  return (
    <div className="screen screen-pricing">
      <header className="screen-bar">
        <h2>Pricing</h2>
        <Switch
          checked={yearly}
          label="Billed yearly"
          onChange={(event) => {
            setYearly(event.target.checked)
          }}
        />
      </header>
      <div className="screen-plans">
        {plans.map((plan) => (
          <section key={plan.name} data-featured={plan.name === 'Business'}>
            <h3>{plan.name}</h3>
            <p>
              {plan.price === null ? (
                <strong className="screen-figure">Custom</strong>
              ) : (
                <>
                  <strong className="screen-figure">
                    ${yearly ? plan.price : Math.round(plan.price * 1.25)}
                  </strong>{' '}
                  <span className="screen-muted">per user a month</span>
                </>
              )}
            </p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant={plan.name === 'Business' ? 'primary' : 'outline'}>
              {plan.action}
            </Button>
          </section>
        ))}
      </div>
    </div>
  )
}
