import { Button, Inline, Stack, Stepper } from '@dotm4x/ui'
import { useState } from 'react'

const panel = {
  padding: '1rem',
  border: 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
}

export default function Interactive() {
  const [step, setStep] = useState(1)

  return (
    <Stack gap={6}>
      <Stepper value={step} onValueChange={setStep}>
        <Stepper.List aria-label="Account setup">
          <Stepper.Item value={1}>
            <Stepper.Indicator />
            <Stepper.Title>Account</Stepper.Title>
          </Stepper.Item>
          <Stepper.Item value={2}>
            <Stepper.Indicator />
            <Stepper.Title>Profile</Stepper.Title>
          </Stepper.Item>
          <Stepper.Item value={3} disabled={step < 2}>
            <Stepper.Indicator />
            <Stepper.Title>Review</Stepper.Title>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Panel value={1} style={panel}>
          Create an account and verify the email.
        </Stepper.Panel>
        <Stepper.Panel value={2} style={panel}>
          Tell us a little about yourself.
        </Stepper.Panel>
        <Stepper.Panel value={3} style={panel}>
          Check the details before finishing.
        </Stepper.Panel>
      </Stepper>
      <Inline gap={0} justify="between">
        <Button
          variant="outline"
          disabled={step === 1}
          onClick={() => {
            setStep(step - 1)
          }}
        >
          Back
        </Button>
        <Button
          disabled={step === 3}
          onClick={() => {
            setStep(step + 1)
          }}
        >
          Next
        </Button>
      </Inline>
    </Stack>
  )
}
