import { forwardRef, type PointerEvent as ReactPointerEvent, useId, useRef, useState } from 'react'

import { Undo, X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Button } from '../button/index.js'
import { Field } from '../field/index.js'
import { Tooltip } from '../tooltip/index.js'

import { getStrokePath, padSize, signatureToSvg } from './helpers/signature.js'
import { messages } from './messages.js'
import type { Signature, SignaturePadProps, SignaturePoint, SignatureStroke } from './types.js'

import './signature-pad.css'

function toPoint(event: PointerEvent, bounds: DOMRect): SignaturePoint {
  const scaleX = bounds.width > 0 ? padSize.width / bounds.width : 1
  const scaleY = bounds.height > 0 ? padSize.height / bounds.height : 1

  return [
    (event.clientX - bounds.left) * scaleX,
    (event.clientY - bounds.top) * scaleY,
    event.pressure,
  ]
}

/**
 * A pad to sign on with a mouse, a finger, or a pen, with undo and clear. The
 * value is the list of strokes; `signatureToSvg` and `signatureToImage` turn it
 * into a picture. It forwards its ref to the outer element.
 */
export const SignaturePad = forwardRef<HTMLDivElement, SignaturePadProps>(function SignaturePad(
  {
    className,
    defaultValue = [],
    description,
    disabled = false,
    error,
    form,
    invalid = false,
    label,
    labels,
    name,
    onValueChange,
    placeholder: placeholderProp,
    readOnly = false,
    strokeWidth = 8,
    value,
    ...props
  },
  ref,
) {
  const id = useId()
  const [uncontrolledValue, setUncontrolledValue] = useState<Signature>(defaultValue)
  const [draft, setDraft] = useState<SignatureStroke | null>(null)
  // The stroke in progress, read by events that can come faster than renders.
  const drawing = useRef<{ pointer: number; points: SignaturePoint[] } | null>(null)
  const strokes = value ?? uncontrolledValue
  const text = useMessages(messages, labels)
  const placeholder = placeholderProp ?? text.placeholder
  const locked = disabled || readOnly
  const invalidState = invalid || Boolean(error)
  const labelId = label ? `${id}-label` : undefined
  const descriptionId = description ? `${id}-description` : undefined
  const errorId = error ? `${id}-error` : undefined

  const change = (next: Signature) => {
    setUncontrolledValue(next)
    onValueChange?.(next)
  }

  const undo = () => {
    if (!locked && strokes.length > 0) {
      change(strokes.slice(0, -1))
    }
  }

  const finish = (event: ReactPointerEvent) => {
    const stroke = drawing.current

    if (stroke?.pointer === event.pointerId) {
      drawing.current = null
      setDraft(null)
      change([...strokes, stroke.points])
    }
  }

  return (
    <Field
      {...props}
      ref={ref}
      className={classNames('frontier-signature-pad', className)}
      disabled={disabled}
      invalid={invalidState}
      data-readonly={readOnly || undefined}
    >
      {label && (
        <span className="frontier-field__label frontier-signature-pad__label" id={labelId}>
          {label}
        </span>
      )}
      <div
        className="frontier-signature-pad__box"
        role="group"
        aria-label={labelId ? undefined : (props['aria-label'] ?? placeholder)}
        aria-labelledby={labelId}
        aria-describedby={[descriptionId, errorId].filter(Boolean).join(' ') || undefined}
        tabIndex={disabled ? undefined : 0}
        onKeyDown={(event) => {
          if (
            (event.ctrlKey || event.metaKey) &&
            !event.shiftKey &&
            event.key.toLowerCase() === 'z'
          ) {
            event.preventDefault()
            undo()
          }
        }}
      >
        <svg
          className="frontier-signature-pad__surface"
          role="img"
          aria-label={strokes.length > 0 ? text.signed : text.empty}
          viewBox={`0 0 ${String(padSize.width)} ${String(padSize.height)}`}
          onPointerDown={(event) => {
            if (locked || event.button !== 0 || drawing.current) {
              return
            }

            event.preventDefault()
            // Preventing the default also keeps the focus away, and Ctrl+Z needs it.
            event.currentTarget.parentElement?.focus({ preventScroll: true })
            event.currentTarget.setPointerCapture(event.pointerId)
            const point = toPoint(event.nativeEvent, event.currentTarget.getBoundingClientRect())
            drawing.current = { pointer: event.pointerId, points: [point] }
            setDraft([point])
          }}
          onPointerMove={(event) => {
            const stroke = drawing.current

            if (stroke?.pointer !== event.pointerId) {
              return
            }

            const bounds = event.currentTarget.getBoundingClientRect()
            // Fast strokes arrive in batches; the points in between keep curves smooth.
            const batch =
              'getCoalescedEvents' in event.nativeEvent
                ? event.nativeEvent.getCoalescedEvents()
                : []
            const events = batch.length > 0 ? batch : [event.nativeEvent]
            stroke.points = [...stroke.points, ...events.map((item) => toPoint(item, bounds))]
            setDraft(stroke.points)
          }}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          {[...strokes, ...(draft ? [draft] : [])].map((stroke, index) => (
            <path key={index} d={getStrokePath(stroke, strokeWidth)} />
          ))}
        </svg>
        {strokes.length === 0 && !draft && (
          <span className="frontier-signature-pad__placeholder" aria-hidden>
            {placeholder}
          </span>
        )}
        {!readOnly && (
          <div className="frontier-signature-pad__actions">
            <Tooltip content={text.undo}>
              <Button
                variant="ghost"
                size="icon-small"
                aria-label={text.undo}
                disabled={disabled || strokes.length === 0}
                onClick={undo}
              >
                <Undo />
              </Button>
            </Tooltip>
            <Tooltip content={text.clear}>
              <Button
                data-icon-press={undefined}
                variant="ghost"
                size="icon-small"
                aria-label={text.clear}
                disabled={disabled || strokes.length === 0}
                onClick={() => {
                  change([])
                }}
              >
                <X />
              </Button>
            </Tooltip>
          </div>
        )}
      </div>
      {description && (
        <span className="frontier-field__description" id={descriptionId}>
          {description}
        </span>
      )}
      {error && (
        <span className="frontier-field__error" id={errorId}>
          {error}
        </span>
      )}
      {name && (
        <input
          type="hidden"
          name={name}
          form={form}
          disabled={disabled}
          value={
            strokes.length > 0
              ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(signatureToSvg(strokes, { strokeWidth }))}`
              : ''
          }
        />
      )}
    </Field>
  )
})
