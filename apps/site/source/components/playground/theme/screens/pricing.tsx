import { Button, Check, Grid, Heading, Inline, Paragraph, Stack, Switch } from '@dotm4x/ui'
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
    <Stack className="screen screen-pricing" gap={8}>
      <Inline justify="between" render={<header />}>
        <Heading>Pricing</Heading>
        <Switch
          checked={yearly}
          label="Billed yearly"
          onChange={(event) => {
            setYearly(event.target.checked)
          }}
        />
      </Inline>
      <Grid className="screen-plans" minItemWidth="11rem" gap={0}>
        {plans.map((plan) => (
          <Stack key={plan.name} render={<section data-featured={plan.name === 'Business'} />}>
            <Heading level={3}>{plan.name}</Heading>
            <Paragraph>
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
            </Paragraph>
            <Stack gap={2} justify="start" render={<ul />}>
              {plan.features.map((feature) => (
                <Inline key={feature} wrap={false} align="stretch" render={<li />}>
                  <Check />
                  {feature}
                </Inline>
              ))}
            </Stack>
            <Button variant={plan.name === 'Business' ? 'primary' : 'outline'}>
              {plan.action}
            </Button>
          </Stack>
        ))}
      </Grid>
    </Stack>
  )
}
