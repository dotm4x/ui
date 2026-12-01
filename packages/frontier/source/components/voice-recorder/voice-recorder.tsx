import { forwardRef, type SyntheticEvent, useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'
import RecordPlugin from 'wavesurfer.js/plugins/record'

import { Check, Mic, MorphIcon, Pause, Trash } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { formatTime } from '../../internal/primitives/media/format.js'
import { AudioPlayer } from '../audio-player/index.js'
import { Button } from '../button/index.js'
import { Tooltip } from '../tooltip/index.js'

import type { TVoiceRecorderLabels, TVoiceRecorderProps } from './types.js'

import './voice-recorder.css'

const defaultLabels: TVoiceRecorderLabels = {
  cancel: 'Cancel recording',
  discard: 'Delete recording',
  error: 'The microphone could not be used. Check its permission.',
  finish: 'Finish recording',
  pause: 'Pause recording',
  preview: 'Voice recording',
  record: 'Record voice note',
  resume: 'Resume recording',
}

interface TSession {
  record: ReturnType<typeof RecordPlugin.create>
  wave: WaveSurfer
  /** A cancelled recording is thrown away when the recorder hands it over. */
  cancelled: boolean
}

/** Browsers record without writing the length, which a player needs to seek. */
function measureDuration(event: SyntheticEvent<HTMLAudioElement>) {
  const audio = event.currentTarget

  if (audio.duration === Number.POSITIVE_INFINITY) {
    audio.addEventListener(
      'durationchange',
      () => {
        audio.currentTime = 0
      },
      { once: true },
    )
    // Seeking past the end makes the browser read the whole file.
    audio.currentTime = Number.MAX_SAFE_INTEGER
  }
}

/**
 * Records a voice note with a live waveform, which can be paused, and plays it
 * back before it is used. It forwards its ref to the outer element.
 */
export const VoiceRecorder = forwardRef<HTMLDivElement, TVoiceRecorderProps>(function VoiceRecorder(
  { className, disabled = false, labels, maxDuration, onDiscard, onRecordingComplete, ...props },
  ref,
) {
  const text = { ...defaultLabels, ...labels }
  const [status, setStatus] = useState<'idle' | 'recording' | 'paused' | 'error'>('idle')
  const [elapsed, setElapsed] = useState(0)
  const [recording, setRecording] = useState<string | null>(null)
  const container = useRef<HTMLDivElement>(null)
  const session = useRef<TSession | null>(null)
  const seconds = useRef(0)
  const active = status === 'recording' || status === 'paused'

  const end = () => {
    const current = session.current
    session.current = null
    current?.wave.destroy()
  }

  useEffect(
    () => () => {
      const current = session.current

      if (current) {
        current.cancelled = true
        current.wave.destroy()
      }
    },
    [],
  )

  useEffect(
    () => () => {
      if (recording) {
        URL.revokeObjectURL(recording)
      }
    },
    [recording],
  )

  const start = async () => {
    const element = container.current

    if (!element || session.current) {
      return
    }

    const style = getComputedStyle(element)
    const wave = WaveSurfer.create({
      container: element,
      height: 32,
      barWidth: 2,
      barGap: 2,
      barRadius: 2,
      barMinHeight: 2,
      cursorWidth: 0,
      interact: false,
      waveColor: style.color,
    })
    const record = wave.registerPlugin(
      RecordPlugin.create({ scrollingWaveform: true, renderRecordedAudio: false }),
    )
    const current: TSession = { record, wave, cancelled: false }
    session.current = current
    seconds.current = 0
    setElapsed(0)

    record.on('record-progress', (milliseconds) => {
      seconds.current = milliseconds / 1000
      setElapsed(seconds.current)

      if (maxDuration !== undefined && seconds.current >= maxDuration) {
        record.stopRecording()
      }
    })
    record.on('record-end', (blob) => {
      if (current.cancelled) {
        return
      }

      // The recorder is still working when it reports, so it is destroyed afterwards.
      queueMicrotask(end)
      setStatus('idle')
      setRecording(URL.createObjectURL(blob))
      onRecordingComplete?.(blob, { duration: seconds.current })
    })

    try {
      await record.startRecording()
      setStatus('recording')
    } catch {
      // Refused permission and a missing microphone end the same way for people.
      end()
      setStatus('error')
    }
  }

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-voice-recorder', className)}
      data-status={recording ? 'recorded' : status}
    >
      {recording ? (
        <AudioPlayer.Root className="frontier-voice-recorder__preview" aria-label={text.preview}>
          <AudioPlayer.Media src={recording} onLoadedMetadata={measureDuration} />
          <AudioPlayer.Controls>
            <AudioPlayer.PlayButton variant="primary" />
            <div className="frontier-voice-recorder__playback">
              <AudioPlayer.Waveform height={32} />
            </div>
            <AudioPlayer.Time />
            <Tooltip content={text.discard}>
              <Button
                variant="ghost"
                size="icon-small"
                aria-label={text.discard}
                disabled={disabled}
                onClick={() => {
                  setRecording(null)
                  onDiscard?.()
                }}
              >
                <Trash />
              </Button>
            </Tooltip>
          </AudioPlayer.Controls>
        </AudioPlayer.Root>
      ) : (
        <div className="frontier-voice-recorder__bar">
          {active ? (
            <Tooltip content={text.cancel}>
              <Button
                variant="ghost"
                size="icon-small"
                aria-label={text.cancel}
                onClick={() => {
                  if (session.current) {
                    session.current.cancelled = true
                  }

                  end()
                  setStatus('idle')
                }}
              >
                <Trash />
              </Button>
            </Tooltip>
          ) : (
            <Button
              className="frontier-voice-recorder__start"
              variant="outline"
              size="small"
              disabled={disabled}
              onClick={() => {
                void start().catch(() => {
                  setStatus('error')
                })
              }}
            >
              <Mic />
              {text.record}
            </Button>
          )}
          {active && (
            <>
              <span className="frontier-voice-recorder__dot" aria-hidden />
              <span className="frontier-voice-recorder__time" role="timer">
                {formatTime(elapsed)}
              </span>
            </>
          )}
          <div ref={container} className="frontier-voice-recorder__wave" aria-hidden />
          {active && (
            <>
              <Tooltip content={status === 'paused' ? text.resume : text.pause}>
                <Button
                  variant="ghost"
                  size="icon-small"
                  aria-label={status === 'paused' ? text.resume : text.pause}
                  onClick={() => {
                    if (status === 'paused') {
                      session.current?.record.resumeRecording()
                      setStatus('recording')
                    } else {
                      session.current?.record.pauseRecording()
                      setStatus('paused')
                    }
                  }}
                >
                  <MorphIcon icon={status === 'paused' ? Mic : Pause} />
                </Button>
              </Tooltip>
              <Tooltip content={text.finish}>
                <Button
                  variant="primary"
                  size="icon-small"
                  aria-label={text.finish}
                  onClick={() => {
                    session.current?.record.stopRecording()
                  }}
                >
                  <Check />
                </Button>
              </Tooltip>
            </>
          )}
          {status === 'error' && (
            <span className="frontier-voice-recorder__error" role="alert">
              {text.error}
            </span>
          )}
        </div>
      )}
    </div>
  )
})
