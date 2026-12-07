import { VoiceRecorder } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [status, setStatus] = useState('Up to 10 seconds')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <VoiceRecorder
        labels={{ record: 'Grabar' }}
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
    </div>
  )
}
