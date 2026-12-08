import { Field } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Field disabled>
      <Field.Label>Email address</Field.Label>
      <Field.Box>
        <Field.Control defaultValue="ana@example.com" />
      </Field.Box>
    </Field>
  )
}
