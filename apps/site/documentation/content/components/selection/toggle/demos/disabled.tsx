import { Toggle } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <>
      <Toggle disabled>Off</Toggle>
      <Toggle disabled defaultPressed>
        On
      </Toggle>
    </>
  )
}
