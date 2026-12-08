import { Blueprint, SegmentedControl } from '@dotm4x/ui'
import { useState } from 'react'

const forms = {
  pill: { x: 0, y: 1, width: 8, height: 4, radius: 2 },
  circle: { x: 1, y: 0, width: 6, height: 6, radius: 3 },
  card: { x: 1, y: 0, width: 6, height: 6, radius: 1 },
  track: { x: 0, y: 2.75, width: 8, height: 0.5, radius: 0.25 },
}

export default function Default() {
  const [name, setName] = useState<keyof typeof forms>('pill')
  const form = forms[name]
  const right = form.x + form.width
  const bottom = form.y + form.height

  return (
    <div style={{ display: 'grid', justifyItems: 'center', width: '100%' }}>
      <SegmentedControl aria-label="Form" value={name} onValueChange={setName}>
        {Object.keys(forms).map((key) => (
          <SegmentedControl.Item key={key} value={key}>
            {key}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
      <Blueprint width={8} height={6} title={name} aria-label={`A ${name}`}>
        <Blueprint.Shape {...form} guides points />
        <Blueprint.Cross at={[4, 3]} />
        <Blueprint.Dimension from={[form.x, -0.75]} to={[right, -0.75]} />
        <Blueprint.Dimension from={[8.75, form.y]} to={[8.75, bottom]} />
      </Blueprint>
    </div>
  )
}
