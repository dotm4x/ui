import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { type ReactElement, useCallback, useMemo, useState } from 'react'

import { useMessages } from '../../../internal/i18n/messages.js'
import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import { Dialog } from '../../dialog/dialog.js'
import { commandContext, type CommandContextValue } from '../context.js'
import { isGroupedCommandList, matchesCommandQuery, rankCommands } from '../helpers/filter.js'
import { useCommandShortcut } from '../hooks/use-command-shortcut.js'
import { messages } from '../messages.js'
import type { CommandDialogProps, CommandRootProps } from '../types.js'

import { CommandFooter } from './footer.js'
import { CommandEmpty } from './group.js'
import { CommandInput } from './input.js'
import { CommandList } from './list.js'

export function CommandRoot({
  items,
  filter = matchesCommandQuery,
  limit,
  onItemSelect,
  autoFocusInput = false,
  children,
}: CommandRootProps & { autoFocusInput?: boolean }): ReactElement {
  const contextValue = useMemo<CommandContextValue>(
    () => ({
      selectItem: (item) => {
        onItemSelect?.(item)
        Promise.resolve(item.onSelect?.()).catch((error: unknown) => {
          queueMicrotask(() => {
            throw error
          })
        })
      },
    }),
    [onItemSelect],
  )
  const content = (
    <AutoSize>
      {children ?? (
        <>
          <CommandInput autoFocus={autoFocusInput} />
          <CommandList />
          <CommandEmpty />
          <CommandFooter />
        </>
      )}
    </AutoSize>
  )

  const [query, setQuery] = useState('')
  const ranked = useMemo(() => rankCommands(items, query), [items, query])
  // The list is always on show, or it would count as closed until typed in. Its first command is
  // highlighted from the start, so Enter runs it.
  const listProps = {
    open: true,
    inline: true,
    autoHighlight: 'always',
    filter,
    limit,
    onValueChange: setQuery,
  } as const

  const root = isGroupedCommandList(ranked) ? (
    <BaseAutocomplete.Root {...listProps} items={ranked}>
      {content}
    </BaseAutocomplete.Root>
  ) : (
    <BaseAutocomplete.Root {...listProps} items={ranked}>
      {content}
    </BaseAutocomplete.Root>
  )

  return <commandContext.Provider value={contextValue}>{root}</commandContext.Provider>
}

/**
 * Modal command palette. It owns open state and the keyboard shortcut, and closes
 * itself when a command is chosen.
 */
export function CommandDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  shortcut = 'Mod+K',
  label: labelProp,
  size = 'medium',
  items,
  filter,
  limit,
  children,
}: CommandDialogProps): ReactElement {
  const text = useMessages(messages)
  const label = labelProp ?? text.palette

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const controlled = open !== undefined
  const openState = open ?? uncontrolledOpen

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!controlled) {
        setUncontrolledOpen(nextOpen)
      }

      onOpenChange?.(nextOpen)
    },
    [controlled, onOpenChange],
  )

  useCommandShortcut(shortcut, () => {
    setOpen(!openState)
  })

  const closePalette = useCallback(() => {
    setOpen(false)
  }, [setOpen])

  return (
    <Dialog open={openState} onOpenChange={setOpen}>
      <Dialog.Content
        size={size}
        showCloseButton={false}
        aria-label={label}
        className="m4x-command__dialog"
      >
        <CommandRoot
          autoFocusInput
          items={items}
          filter={filter}
          limit={limit}
          onItemSelect={closePalette}
        >
          {children}
        </CommandRoot>
      </Dialog.Content>
    </Dialog>
  )
}
