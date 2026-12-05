import {
  isValidElement,
  type ReactElement,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { ImageZoom } from '../../image-zoom/image-zoom.js'
import { lightboxContext, type LightboxContextValue } from '../context.js'
import { registerContext, usePictures } from '../hooks.js'
import type { LightboxProps, LightboxTriggerProps } from '../types.js'

export function LightboxRoot({
  children,
  defaultValue,
  loop = false,
  onValueChange,
  value,
  ...props
}: LightboxProps): ReactElement {
  const [items, register] = usePictures()
  // Without one, the first picture is shown.
  const [internalValue, setInternalValue] = useState(defaultValue)
  const currentId = value ?? internalValue
  const count = items.length
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === currentId),
  )

  // Which way people went to the shown picture. The buttons say it themselves, because going
  // round from the last picture to the first is still going forward. Otherwise the order says it.
  const [travel, setTravel] = useState<{
    direction: LightboxContextValue['direction']
    index: number
  }>({ direction: 'forward', index })
  if (travel.index !== index) {
    setTravel({ direction: index > travel.index ? 'forward' : 'backward', index })
  }

  const contextValue = useMemo<LightboxContextValue>(() => {
    const select = (id: string): void => {
      if (value === undefined) {
        setInternalValue(id)
      }

      onValueChange?.(id)
    }

    const goTo = (target: number): void => {
      const wrapped = loop ? (target + count) % count : target
      const item = items[wrapped]

      if (item && wrapped !== index) {
        // A target past the end is still ahead, even though it wraps to an earlier picture.
        setTravel({ direction: target > index ? 'forward' : 'backward', index: wrapped })
        select(item.id)
      }
    }

    return {
      count,
      direction: travel.direction,
      goTo,
      index,
      item: items[index],
      items,
      next: () => {
        goTo(index + 1)
      },
      nextAvailable: loop ? count > 1 : index < count - 1,
      previous: () => {
        goTo(index - 1)
      },
      previousAvailable: loop ? count > 1 : index > 0,
    }
  }, [count, index, items, loop, onValueChange, travel.direction, value])

  return (
    <lightboxContext.Provider value={contextValue}>
      <registerContext.Provider value={register}>
        <ImageZoom
          {...props}
          value={items[index]?.id}
          onValueChange={(id) => {
            const item = items.find((candidate) => candidate.id === id)
            if (item) {
              if (value === undefined) {
                setInternalValue(item.id)
              }

              onValueChange?.(item.id)
            }
          }}
        >
          {children}
        </ImageZoom>
      </registerContext.Provider>
    </lightboxContext.Provider>
  )
}

export function LightboxTrigger({
  alt,
  caption,
  children,
  className,
  src,
  thumbnail,
  value,
}: LightboxTriggerProps): ReactElement {
  const register = useContext(registerContext)
  const marker = useRef<HTMLSpanElement>(null)
  const image = isValidElement<{ src?: string; alt?: string }>(children) ? children.props : {}
  const full = src ?? image.src ?? ''
  const text = alt ?? image.alt ?? ''

  if (!register) {
    throw new Error('Lightbox.Trigger must be used within Lightbox.')
  }

  useLayoutEffect(
    () =>
      marker.current
        ? register(marker.current, { id: value, src: full, alt: text, caption, thumbnail })
        : undefined,
    [caption, full, register, text, thumbnail, value],
  )

  return (
    <>
      {/* Marks the place of the picture among the others. */}
      <span ref={marker} hidden />
      <ImageZoom.Trigger {...(className === undefined ? {} : { className })} value={value}>
        {children}
      </ImageZoom.Trigger>
    </>
  )
}
