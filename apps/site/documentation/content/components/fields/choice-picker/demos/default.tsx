import { ChoicePicker } from '@rayscale/frontier'
import { useState } from 'react'

function Swatch({ color }: { color: string }) {
  return (
    <span
      style={{
        display: 'block',
        width: '100%',
        aspectRatio: '1',
        borderRadius: '50%',
        background: color,
      }}
    />
  )
}

export default function Default() {
  const [color, setColor] = useState('ocean')

  return (
    <ChoicePicker label="Theme" value={color} onValueChange={setColor}>
      <ChoicePicker.Option preview={<Swatch color="#2563eb" />} value="ocean">
        Ocean
      </ChoicePicker.Option>
      <ChoicePicker.Option preview={<Swatch color="#15803d" />} value="forest">
        Forest
      </ChoicePicker.Option>
      <ChoicePicker.Option preview={<Swatch color="#f97316" />} value="sunset">
        Sunset
      </ChoicePicker.Option>
    </ChoicePicker>
  )
}
