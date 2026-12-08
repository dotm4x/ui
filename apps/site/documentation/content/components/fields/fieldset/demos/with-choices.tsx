import { CheckboxGroup, Fieldset } from '@dotm4x/ui'

export default function WithChoices() {
  return (
    <Fieldset>
      <Fieldset.Legend>Preferences</Fieldset.Legend>
      <CheckboxGroup label="Notifications" defaultValue={['email']}>
        <CheckboxGroup.Item value="email" label="Email" />
        <CheckboxGroup.Item value="push" label="Push" />
      </CheckboxGroup>
    </Fieldset>
  )
}
