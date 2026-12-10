import {
  ComingSoonDrawing,
  Illustration,
  SegmentedControl,
  Stack,
  UnavailableDrawing,
} from '@dotm4x/ui'
import { useState } from 'react'

export default function States() {
  const [state, setState] = useState('soon')

  return (
    <Stack style={{ width: '100%' }} gap={0} align="center">
      <SegmentedControl aria-label="State" value={state} onValueChange={setState}>
        <SegmentedControl.Item value="soon">Soon</SegmentedControl.Item>
        <SegmentedControl.Item value="off">Offline</SegmentedControl.Item>
      </SegmentedControl>
      <Illustration>
        <Illustration.Media>
          {state === 'soon' ? <ComingSoonDrawing /> : <UnavailableDrawing />}
        </Illustration.Media>
        <Illustration.Title>
          {state === 'soon' ? 'Reports are coming soon' : 'The server cannot be reached'}
        </Illustration.Title>
      </Illustration>
    </Stack>
  )
}
