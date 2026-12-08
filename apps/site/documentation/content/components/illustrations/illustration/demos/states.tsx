import { ComingSoonDrawing, Illustration, SegmentedControl, UnavailableDrawing } from '@dotm4x/ui'
import { useState } from 'react'

export default function States() {
  const [state, setState] = useState('soon')

  return (
    <div style={{ display: 'grid', justifyItems: 'center', width: '100%' }}>
      <SegmentedControl aria-label="State" value={state} onValueChange={setState}>
        <SegmentedControl.Item value="soon">Soon</SegmentedControl.Item>
        <SegmentedControl.Item value="off">Offline</SegmentedControl.Item>
      </SegmentedControl>
      <Illustration>
        <Illustration.Media>
          {state === 'soon' ? <ComingSoonDrawing /> : <UnavailableDrawing />}
        </Illustration.Media>
        <Illustration.Title>
          {state === 'soon' ? 'Reports are coming soon' : 'We cannot reach the server'}
        </Illustration.Title>
      </Illustration>
    </div>
  )
}
