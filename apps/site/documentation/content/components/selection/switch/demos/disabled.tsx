import { Switch } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <>
      <Switch label="Sync" disabled />
      <Switch label="Backups" disabled defaultChecked />
    </>
  )
}
