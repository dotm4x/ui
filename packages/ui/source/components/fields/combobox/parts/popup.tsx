import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { forwardRef, Fragment, useEffect, useState } from 'react'

import { durationEnter } from '../../../../styles/motion.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import { FloatingPopup } from '../../../internal/primitives/floating-popup/floating-popup.js'
import { StaggerOptions } from '../../../internal/primitives/stagger-options/stagger-options.js'
import { isOptionGroup } from '../helpers/items.js'
import type {
  ComboboxContentProps,
  ComboboxEmptyProps,
  ComboboxListProps,
  ComboboxOption,
  ComboboxOptionGroup,
} from '../types.js'

import { ComboboxItem } from './item.js'

/** Whether the entry of the list is over: its options come in with their own animation first. */
function useEntered(): boolean {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setEntered(true)
    }, durationEnter * 2000)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [])

  return entered
}

export const ComboboxContent = forwardRef<HTMLDivElement, ComboboxContentProps>(
  function ComboboxContent(
    {
      side = 'bottom',
      align = 'start',
      sideOffset = 4,
      alignOffset,
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <FloatingPopup
        Portal={BaseCombobox.Portal}
        Positioner={BaseCombobox.Positioner}
        Popup={BaseCombobox.Popup}
        placement={{ side, align, sideOffset, alignOffset }}
        positionerClassName="m4x-combobox__positioner"
        popupProps={{
          ...props,
          ref,
          className: classNames(
            'm4x-combobox__popup m4x-option-popup m4x-floating-surface',
            className,
          ),
          children: (
            <>
              <StaggerOptions />
              <AnimatedHighlight />
              {children}
            </>
          ),
        }}
      />
    )
  },
)

export const ComboboxList = forwardRef<HTMLDivElement, ComboboxListProps>(function ComboboxList(
  { className, children, ...props },
  ref,
) {
  const entered = useEntered()

  const renderOption =
    children ??
    ((option: ComboboxOption) => (
      <ComboboxItem
        value={option.value}
        disabled={option.disabled}
        description={option.description}
      >
        {option.label}
      </ComboboxItem>
    ))

  // The list animates its height as the query takes options away.
  return (
    <AutoSize animate={entered} axis="vertical" className="m4x-combobox__list-container">
      <BaseCombobox.List
        ref={ref}
        className={classNames('m4x-combobox__list m4x-option-list', className)}
        {...props}
      >
        {(entry: ComboboxOption | ComboboxOptionGroup, index: number) =>
          isOptionGroup(entry) ? (
            <BaseCombobox.Group
              key={entry.label}
              items={entry.items}
              className="m4x-combobox__group m4x-option-group"
            >
              <BaseCombobox.GroupLabel className="m4x-combobox__group-label m4x-option-group__label">
                {entry.label}
              </BaseCombobox.GroupLabel>
              <BaseCombobox.Collection>
                {(option: ComboboxOption, optionIndex: number) => (
                  <Fragment key={option.value}>{renderOption(option, optionIndex)}</Fragment>
                )}
              </BaseCombobox.Collection>
            </BaseCombobox.Group>
          ) : (
            <Fragment key={entry.value}>{renderOption(entry, index)}</Fragment>
          )
        }
      </BaseCombobox.List>
    </AutoSize>
  )
})

export const ComboboxEmpty = forwardRef<HTMLDivElement, ComboboxEmptyProps>(function ComboboxEmpty(
  { className, ...props },
  ref,
) {
  return (
    <BaseCombobox.Empty
      ref={ref}
      className={classNames('m4x-combobox__empty', className)}
      {...props}
    />
  )
})
