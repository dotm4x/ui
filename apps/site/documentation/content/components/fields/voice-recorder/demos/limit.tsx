import { Stack, VoiceRecorder } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [status, setStatus] = useState('Up to 10 seconds')

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <VoiceRecorder
        maxDuration={10}
        onDiscard={() => {
          setStatus('Discarded')
        }}
        onRecordingComplete={(recording, { duration }) => {
          setStatus(`${duration.toFixed(1)} s, ${String(recording.size)} bytes`)
        }}
      />
      <output>{status}</output>
      <VoiceRecorder disabled />
    </Stack>
  )
}
