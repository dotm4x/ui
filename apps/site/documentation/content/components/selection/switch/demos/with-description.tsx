import { Switch } from '@dotm4x/ui'

export default function WithDescription() {
  return (
    <Switch
      label="Notifications"
      description="Send a message when someone replies to a comment."
      defaultChecked
    />
  )
}
