import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { VoiceRecorder } from '../../../../source/components/fields/voice-recorder/index.js'

const mock = vi.hoisted(() => ({
  listeners: new Map<string, (value: unknown) => void>(),
  record: {
    startRecording: vi.fn(),
    stopRecording: vi.fn(),
    pauseRecording: vi.fn(),
    resumeRecording: vi.fn(),
  },
  destroy: vi.fn(),
}))

vi.mock('wavesurfer.js/plugins/record', () => ({
  default: {
    create: () => ({
      ...mock.record,
      on: (event: string, listener: (value: unknown) => void) => {
        mock.listeners.set(event, listener)
      },
    }),
  },
}))

vi.mock('wavesurfer.js', () => ({
  default: {
    create: () => ({
      registerPlugin: <TPlugin,>(plugin: TPlugin) => plugin,
      destroy: mock.destroy,
      setOptions: vi.fn(),
      on: vi.fn(),
    }),
  },
}))

function emit(event: string, value: unknown) {
  act(() => {
    mock.listeners.get(event)?.(value)
  })
}

describe('VoiceRecorder', () => {
  const revoke = vi.fn()

  beforeEach(() => {
    mock.record.startRecording.mockResolvedValue(undefined)
    URL.createObjectURL = vi.fn(() => 'blob:note')
    URL.revokeObjectURL = revoke
    vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined)
  })

  afterEach(() => {
    vi.clearAllMocks()
    mock.listeners.clear()
  })

  async function record(user: ReturnType<typeof userEvent.setup>) {
    await user.click(screen.getByRole('button', { name: 'Record voice note' }))
    await screen.findByRole('button', { name: 'Finish recording' })
  }

  it('records, pauses, and hands over the audio', async () => {
    const user = userEvent.setup()
    const onRecordingComplete = vi.fn()
    const onDiscard = vi.fn()
    render(<VoiceRecorder onRecordingComplete={onRecordingComplete} onDiscard={onDiscard} />)

    await record(user)
    emit('record-progress', 4200)

    expect(screen.getByRole('timer')).toHaveTextContent('0:04')

    await user.click(screen.getByRole('button', { name: 'Pause recording' }))
    await user.click(screen.getByRole('button', { name: 'Resume recording' }))
    await user.click(screen.getByRole('button', { name: 'Finish recording' }))

    expect(mock.record.pauseRecording).toHaveBeenCalled()
    expect(mock.record.resumeRecording).toHaveBeenCalled()
    expect(mock.record.stopRecording).toHaveBeenCalled()

    const blob = new Blob(['a'])
    emit('record-end', blob)

    expect(onRecordingComplete).toHaveBeenCalledWith(blob, { duration: 4.2 })
    expect(screen.getByRole('region', { name: 'Voice recording' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Delete recording' }))

    expect(onDiscard).toHaveBeenCalled()
    expect(revoke).toHaveBeenCalledWith('blob:note')
  })

  it('throws away a cancelled recording', async () => {
    const user = userEvent.setup()
    const onRecordingComplete = vi.fn()
    render(<VoiceRecorder onRecordingComplete={onRecordingComplete} />)

    await record(user)
    await user.click(screen.getByRole('button', { name: 'Cancel recording' }))
    emit('record-end', new Blob(['a']))

    expect(onRecordingComplete).not.toHaveBeenCalled()
    expect(mock.destroy).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Record voice note' })).toBeInTheDocument()
  })

  it('finishes at the longest duration', async () => {
    const user = userEvent.setup()
    render(<VoiceRecorder maxDuration={3} />)

    await record(user)
    emit('record-progress', 3000)

    expect(mock.record.stopRecording).toHaveBeenCalled()
  })

  it('says when the microphone cannot be used', async () => {
    const user = userEvent.setup()
    mock.record.startRecording.mockRejectedValue(new Error('NotAllowedError'))
    render(<VoiceRecorder />)

    await user.click(screen.getByRole('button', { name: 'Record voice note' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('microphone')
  })

  it('reads the length of a recording that does not state it', async () => {
    const user = userEvent.setup()
    render(<VoiceRecorder />)
    await record(user)
    emit('record-end', new Blob(['a']))

    const audio = document.querySelector('audio')

    if (!audio) {
      throw new Error('No audio element.')
    }

    Object.defineProperty(audio, 'duration', { value: Number.POSITIVE_INFINITY })
    fireEvent.loadedMetadata(audio)

    expect(audio.currentTime).toBeGreaterThan(0)
  })
})
