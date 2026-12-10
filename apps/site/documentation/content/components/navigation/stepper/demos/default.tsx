import { Stepper } from '@dotm4x/ui'

const panel = {
  padding: '1rem',
  border: 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
}

export default function Default() {
  return (
    <Stepper defaultValue={2}>
      <Stepper.List aria-label="Account setup">
        <Stepper.Item value={1}>
          <Stepper.Indicator />
        </Stepper.Item>
        <Stepper.Item value={2}>
          <Stepper.Indicator />
        </Stepper.Item>
        <Stepper.Item value={3}>
          <Stepper.Indicator />
        </Stepper.Item>
        <Stepper.Item value={4}>
          <Stepper.Indicator />
        </Stepper.Item>
      </Stepper.List>
      <Stepper.Panel value={1} style={panel}>
        Create an account and verify the email.
      </Stepper.Panel>
      <Stepper.Panel value={2} style={panel}>
        Tell us a little about yourself.
      </Stepper.Panel>
      <Stepper.Panel value={3} style={panel}>
        Choose the plan that fits the team.
      </Stepper.Panel>
      <Stepper.Panel value={4} style={panel}>
        Check the details before finishing.
      </Stepper.Panel>
    </Stepper>
  )
}
