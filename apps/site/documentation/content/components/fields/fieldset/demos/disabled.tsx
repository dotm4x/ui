import { Field, Fieldset } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Fieldset disabled>
      <Fieldset.Legend>Billing address</Fieldset.Legend>
      <Field>
        <Field.Label>Street</Field.Label>
        <Field.Box>
          <Field.Control defaultValue="12 Main Street" />
        </Field.Box>
      </Field>
    </Fieldset>
  )
}
