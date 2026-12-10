import { Checkbox } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <>
      <Checkbox label="Unavailable" disabled />
      <Checkbox label="Required by the plan" disabled defaultChecked />
    </>
  )
}
