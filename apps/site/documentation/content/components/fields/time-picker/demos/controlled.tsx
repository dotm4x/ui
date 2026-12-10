import { Paragraph, TimePicker } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [time, setTime] = useState<string | null>('08:45')

  return (
    <>
      <TimePicker aria-label="Alarm" value={time} onValueChange={setTime} />
      <Paragraph>Selected: {time ?? 'none'}</Paragraph>
    </>
  )
}
