import { Paragraph, Toggle } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [pressed, setPressed] = useState(false)

  return (
    <>
      <Toggle pressed={pressed} onPressedChange={setPressed}>
        Notifications
      </Toggle>
      <Paragraph>{pressed ? 'On' : 'Off'}</Paragraph>
    </>
  )
}
