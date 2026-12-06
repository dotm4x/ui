import { type ForwardedRef, forwardRef, Fragment, type ReactElement, useId, useState } from 'react'

import { ChevronDown } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Button } from '../button/button.js'
import { ChoiceGrid } from '../choice-grid/choice-grid.js'
import { Dialog } from '../dialog/dialog.js'
import { Field } from '../field/field.js'
import { Tabs } from '../tabs/tabs.js'

import { messages } from './messages.js'
import { ChoicePickerGroup, ChoicePickerOption } from './parts.js'
import { type OptionGroup, readGroups } from './read-groups.js'
import type { ChoicePickerProps } from './types.js'

import './choice-picker.css'

export type { ChoicePickerGroupProps, ChoicePickerOptionProps, ChoicePickerProps } from './types.js'

function toList(value: string | readonly string[] | undefined): readonly string[] | undefined {
  if (typeof value !== 'string') {
    return value
  }

  return value === '' ? [] : [value]
}

const ChoicePickerRoot = forwardRef(function ChoicePicker(
  {
    children,
    className,
    closeOnSelect: closeOnSelectProp,
    defaultValue,
    description,
    id,
    label,
    maxPreviews = 2,
    onValueChange,
    placeholder,
    type = 'single',
    value,
    ...props
  }: ChoicePickerProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const text = useMessages(messages)
  const generated = useId()
  const buttonId = id ?? generated
  const [open, setOpen] = useState(false)
  // Taking several needs the dialog to stay.
  const closeOnSelect = closeOnSelectProp ?? type === 'single'
  const [own, setOwn] = useState<readonly string[]>(() => toList(defaultValue) ?? [])
  const chosen = toList(value) ?? own
  const groups = readGroups(children)
  const picked = groups
    .flatMap((group) => group.options)
    .filter((option) => chosen.includes(option.value))

  const change = (next: string[]): void => {
    setOwn(next)

    if (type === 'multiple') {
      ;(onValueChange as ((value: string[]) => void) | undefined)?.(next)
    } else {
      ;(onValueChange as ((value: string) => void) | undefined)?.(next[0] ?? '')
    }
  }

  // Named groups are the categories of the dialog; loose options come before them, as "All".
  const categories = groups.some((group) => group.label !== undefined)
    ? groups.map((group) => ({ ...group, label: group.label ?? text.other }))
    : []

  const grid = (group: OptionGroup): ReactElement => {
    const current = group.options.find((option) => chosen.includes(option.value))?.value

    return (
      <ChoiceGrid
        aria-label={group.label ?? (typeof label === 'string' ? label : undefined)}
        minItemWidth="6rem"
        value={current ?? ''}
        onValueChange={(next) => {
          if (closeOnSelect) {
            setOpen(false)
          }

          if (type === 'single') {
            change([next])
            return
          }

          // Pressing the chosen one again takes it off.
          const others = chosen.filter(
            (item) => !group.options.some((option) => option.value === item),
          )
          change(next === current ? [...others] : [...others, next])
        }}
      >
        {group.options.map((option) => (
          <ChoiceGrid.Item key={option.value} value={option.value}>
            {option.badge !== undefined && (
              <span className="frontier-choice-picker__badge">{option.badge}</span>
            )}
            {option.preview !== undefined && <ChoiceGrid.Media>{option.preview}</ChoiceGrid.Media>}
            <ChoiceGrid.Title>{option.children}</ChoiceGrid.Title>
            {option.description !== undefined && (
              <ChoiceGrid.Description>{option.description}</ChoiceGrid.Description>
            )}
          </ChoiceGrid.Item>
        ))}
      </ChoiceGrid>
    )
  }

  return (
    <div className={classNames('frontier-field', 'frontier-choice-picker')}>
      <label className="frontier-field__label" htmlFor={buttonId}>
        {label}
      </label>
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Trigger>
          <Field.Box
            ref={ref}
            className={classNames('frontier-choice-picker__trigger', className)}
            render={<button {...props} id={buttonId} type="button" />}
          >
            {picked.some((option) => option.preview !== undefined) && (
              <span aria-hidden="true" className="frontier-choice-picker__previews">
                {picked.slice(0, maxPreviews).map((option) => (
                  <span key={option.value} className="frontier-choice-picker__preview">
                    {option.preview}
                  </span>
                ))}
                {picked.length > maxPreviews && (
                  <span className="frontier-choice-picker__more">
                    +{picked.length - maxPreviews}
                  </span>
                )}
              </span>
            )}
            <span
              className="frontier-field__value"
              data-placeholder={picked.length === 0 ? '' : undefined}
            >
              {picked.length === 0
                ? (placeholder ?? text.choose)
                : picked.map((option, index) => (
                    <span key={option.value}>
                      {index > 0 && ', '}
                      {option.children}
                    </span>
                  ))}
            </span>
            <span aria-hidden="true" className="frontier-field__icon">
              <ChevronDown />
            </span>
          </Field.Box>
        </Dialog.Trigger>
        <Dialog.Content className="frontier-choice-picker__dialog">
          <Dialog.Header>
            <Dialog.Title>{label}</Dialog.Title>
            {description && <Dialog.Description>{description}</Dialog.Description>}
          </Dialog.Header>
          {categories.length > 1 ? (
            <Tabs defaultValue={categories[0]?.label ?? ''}>
              <Tabs.List aria-label={typeof label === 'string' ? label : undefined}>
                {categories.map((group) => (
                  <Tabs.Trigger key={group.label} value={group.label}>
                    {group.label}
                    {group.badge !== undefined && (
                      <span className="frontier-choice-picker__tab-badge">{group.badge}</span>
                    )}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {categories.map((group) => (
                <Tabs.Content key={group.label} value={group.label}>
                  {grid(group)}
                </Tabs.Content>
              ))}
            </Tabs>
          ) : (
            groups.map((group) => <Fragment key={group.label ?? ''}>{grid(group)}</Fragment>)
          )}
          {!closeOnSelect && (
            <Dialog.Footer>
              <Button
                onClick={() => {
                  setOpen(false)
                }}
              >
                {text.done}
              </Button>
            </Dialog.Footer>
          )}
        </Dialog.Content>
      </Dialog>
    </div>
  )
})

/**
 * A field that shows what is chosen with a small picture, and opens a dialog of options to see
 * before choosing.
 */
export const ChoicePicker = Object.assign(ChoicePickerRoot, {
  /** One option. */
  Option: ChoicePickerOption,
  /** A named set of options. */
  Group: ChoicePickerGroup,
})
