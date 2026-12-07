import {
  Button,
  ChoiceList,
  CreditCard,
  Input,
  Item,
  PhoneInput,
  Separator,
  Stepper,
} from '@rayscale/frontier'
import { type SyntheticEvent, useState } from 'react'

const products = [
  { name: 'Wool sweater', detail: 'Size M', price: 89 },
  { name: 'Canvas bag', detail: 'Sand', price: 42 },
]

const shippings = [
  { value: 'standard', label: 'Standard, 5 days', price: 0 },
  { value: 'express', label: 'Express, 2 days', price: 12 },
]

const steps = ['Shipping', 'Payment', 'Review']

const money = (value: number) => `$${value.toFixed(2)}`

// The same frame as the sidebar examples. Full screen, it has no edges.
const frame = {
  inlineSize: '100%',
  blockSize: 'var(--block-height, 40rem)',
  border: 'var(--block-border, var(--frontier-border-width) solid var(--frontier-color-border))',
  borderRadius: 'var(--block-radius, var(--frontier-radius-lg))',
  overflow: 'auto',
}

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--frontier-spacing-4)',
} as const

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [paid, setPaid] = useState(false)
  const [shipping, setShipping] = useState('standard')
  const [phone, setPhone] = useState('')
  const [fields, setFields] = useState({
    name: '',
    address: '',
    city: '',
    card: '',
    expiry: '',
    code: '',
  })
  const delivery = shippings.find((option) => option.value === shipping)
  const total = products.reduce((sum, product) => sum + product.price, 0) + (delivery?.price ?? 0)

  function bind(key: keyof typeof fields) {
    return {
      required: true,
      value: fields[key],
      onChange: (event: { target: { value: string } }) => {
        const { value } = event.target
        setFields((all) => ({ ...all, [key]: value }))
      },
    }
  }

  // The browser checks the fields before it lets the form go.
  function next(event: SyntheticEvent) {
    event.preventDefault()

    if (step === steps.length) {
      setPaid(true)
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div style={frame}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: 'var(--frontier-spacing-8)',
          maxInlineSize: '56rem',
          marginInline: 'auto',
          padding: 'var(--frontier-spacing-6)',
        }}
      >
        <form onSubmit={next} style={{ ...column, flex: '2 1 18rem', minInlineSize: 0 }}>
          {paid ? (
            <div role="status" style={column}>
              <h3 style={{ margin: 0 }}>Thank you, {fields.name}</h3>
              <p>Your order is on its way to {fields.city}.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setPaid(false)
                  setStep(1)
                }}
              >
                Start again
              </Button>
            </div>
          ) : (
            <>
              <Stepper value={step} onValueChange={setStep}>
                <Stepper.List aria-label="Checkout">
                  {steps.map((title, index) => (
                    <Stepper.Item key={title} value={index + 1} disabled={index + 1 > step}>
                      <Stepper.Indicator />
                      <Stepper.Title>{title}</Stepper.Title>
                    </Stepper.Item>
                  ))}
                </Stepper.List>
                <Stepper.Panel value={1}>
                  {step === 1 && (
                    <div style={column}>
                      <Input label="Full name" autoComplete="name" {...bind('name')} />
                      <Input label="Address" autoComplete="street-address" {...bind('address')} />
                      <Input label="City" autoComplete="address-level2" {...bind('city')} />
                      <PhoneInput label="Phone" value={phone} onValueChange={setPhone} />
                      <ChoiceList
                        aria-label="Delivery"
                        value={shipping}
                        onValueChange={setShipping}
                      >
                        {shippings.map((option) => (
                          <ChoiceList.Item key={option.value} value={option.value}>
                            <ChoiceList.Title>{option.label}</ChoiceList.Title>
                            <ChoiceList.Description>
                              {option.price === 0 ? 'Free' : money(option.price)}
                            </ChoiceList.Description>
                          </ChoiceList.Item>
                        ))}
                      </ChoiceList>
                    </div>
                  )}
                </Stepper.Panel>
                <Stepper.Panel value={2}>
                  {step === 2 && (
                    <div style={column}>
                      <CreditCard
                        number={fields.card || '•••• •••• •••• ••••'}
                        holder={fields.name}
                        expiry={fields.expiry || 'MM/YY'}
                      />
                      <Input
                        label="Card number"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="4242 4242 4242 4242"
                        pattern="[0-9 ]{15,19}"
                        {...bind('card')}
                      />
                      <Input
                        label="Expiry"
                        autoComplete="cc-exp"
                        placeholder="MM/YY"
                        pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                        {...bind('expiry')}
                      />
                      <Input
                        label="Security code"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        pattern="[0-9]{3,4}"
                        {...bind('code')}
                      />
                    </div>
                  )}
                </Stepper.Panel>
                <Stepper.Panel value={3}>
                  {step === 3 && (
                    <div style={column}>
                      <p>
                        {fields.name}, {fields.address}, {fields.city}
                      </p>
                      <p>{delivery?.label}</p>
                      <p>Card ending in {fields.card.slice(-4)}</p>
                    </div>
                  )}
                </Stepper.Panel>
              </Stepper>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button
                  variant="outline"
                  disabled={step === 1}
                  onClick={() => {
                    setStep(step - 1)
                  }}
                >
                  Back
                </Button>
                <Button type="submit">
                  {step === steps.length ? `Pay ${money(total)}` : 'Continue'}
                </Button>
              </div>
            </>
          )}
        </form>
        <section aria-label="Order summary" style={{ ...column, flex: '1 1 14rem' }}>
          <Item.Group>
            {products.map((product) => (
              <Item key={product.name} size="small">
                <Item.Content>
                  <Item.Title>{product.name}</Item.Title>
                  <Item.Description>{product.detail}</Item.Description>
                </Item.Content>
                <Item.Actions>{money(product.price)}</Item.Actions>
              </Item>
            ))}
          </Item.Group>
          <Separator />
          <Item size="small">
            <Item.Content>
              <Item.Title>Total</Item.Title>
              <Item.Description>Includes delivery</Item.Description>
            </Item.Content>
            <Item.Actions>{money(total)}</Item.Actions>
          </Item>
        </section>
      </div>
    </div>
  )
}
