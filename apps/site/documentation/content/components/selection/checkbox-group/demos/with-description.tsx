import { CheckboxGroup } from '@dotm4x/ui'

export default function WithDescription() {
  return (
    <CheckboxGroup label="Notifications" description="Choose how to be notified.">
      <CheckboxGroup.Item
        value="email"
        label="Email"
        description="A summary at the end of each day."
      />
      <CheckboxGroup.Item value="push" label="Push" description="Instant alerts on the phone." />
    </CheckboxGroup>
  )
}
