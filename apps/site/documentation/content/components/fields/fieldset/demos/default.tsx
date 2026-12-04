import { Field, Fieldset } from '@rayscale/frontier'

export default function Default() {
  return (
    <Fieldset>
      <Fieldset.Legend>Contact</Fieldset.Legend>
      <Field>
        <Field.Label>Email</Field.Label>
        <Field.Box>
          <Field.Control type="email" />
        </Field.Box>
      </Field>
      <Field>
        <Field.Label>Phone</Field.Label>
        <Field.Box>
          <Field.Control type="tel" />
        </Field.Box>
      </Field>
    </Fieldset>
  )
}
