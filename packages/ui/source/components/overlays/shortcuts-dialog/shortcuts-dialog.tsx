import { forwardRef, type ReactElement, type RefObject, useRef, useState } from 'react'

import { Item } from '../../content/item/index.js'
import { ScrollArea } from '../../content/scroll-area/index.js'
import { Shortcut } from '../../content/shortcut/index.js'
import { SearchField } from '../../fields/search-field/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Stack } from '../../layout/stack/index.js'
import { Paragraph } from '../../text/paragraph/index.js'
import { Dialog } from '../dialog/index.js'

import { messages } from './messages.js'
import type {
  ShortcutsDialogContentProps,
  ShortcutsDialogGroup,
  ShortcutsDialogProps,
} from './types.js'

import './shortcuts-dialog.css'

export type * from './types.js'

// What matches by its name or its keys; a group left empty goes with them.
function filter(groups: readonly ShortcutsDialogGroup[], query: string): ShortcutsDialogGroup[] {
  const wanted = query.trim().toLocaleLowerCase()

  return groups
    .map((group) => ({
      ...group,
      shortcuts: group.shortcuts.filter(({ label, keys }) =>
        `${label} ${keys.join(' ')} ${keys.join('+')}`.toLocaleLowerCase().includes(wanted),
      ),
    }))
    .filter((group) => group.shortcuts.length > 0)
}

// Inside the popup, so the search is empty again every time the dialog opens.
function List({
  groups,
  searchRef,
}: {
  groups: readonly ShortcutsDialogGroup[]
  searchRef: RefObject<HTMLInputElement | null>
}): ReactElement {
  const text = useMessages(messages)
  const [query, setQuery] = useState('')
  const found = filter(groups, query)

  return (
    <>
      <SearchField
        aria-label={text.search}
        onValueChange={setQuery}
        placeholder={text.search}
        ref={searchRef}
        value={query}
      />
      <ScrollArea
        aria-label={text.title}
        className="m4x-shortcuts-dialog__list"
        edgeEffect="blur"
        edgeEffectSize="var(--m4x-spacing-6)"
        scrollbar="auto"
      >
        <Stack className="m4x-shortcuts-dialog__groups">
          {found.map((group) => (
            <Item.Group key={group.title} title={group.title} variant="boxed">
              {group.shortcuts.map((shortcut) => (
                <Item key={shortcut.label} size="small">
                  <Item.Content>
                    <Item.Title>{shortcut.label}</Item.Title>
                  </Item.Content>
                  <Item.Actions className="m4x-shortcuts-dialog__keys">
                    {shortcut.keys.map((key) => (
                      <Shortcut key={key}>{key}</Shortcut>
                    ))}
                  </Item.Actions>
                </Item>
              ))}
            </Item.Group>
          ))}
          {found.length === 0 && <Paragraph size="small">{text.empty}</Paragraph>}
        </Stack>
      </ScrollArea>
    </>
  )
}

const Content = forwardRef<HTMLDivElement, ShortcutsDialogContentProps>(
  function ShortcutsDialogContent({ className, groups, ...props }, ref) {
    const text = useMessages(messages)
    const search = useRef<HTMLInputElement>(null)

    return (
      <Dialog.Content
        initialFocus={search}
        {...props}
        className={classNames('m4x-shortcuts-dialog', className)}
        ref={ref}
      >
        <Dialog.Header>
          <Dialog.Title>{text.title}</Dialog.Title>
        </Dialog.Header>
        <List groups={groups} searchRef={search} />
      </Dialog.Content>
    )
  },
)

// A root of its own, so its parts do not hang from `Dialog` itself.
function Root(props: ShortcutsDialogProps): ReactElement {
  return <Dialog {...props} />
}

export interface ShortcutsDialogComponent {
  (props: ShortcutsDialogProps): ReactElement
  /** Opens the dialog, as `Dialog.Trigger`. */
  Trigger: typeof Dialog.Trigger
  /** The window, with the search and the shortcuts. */
  Content: typeof Content
}

/**
 * The keyboard shortcuts of an application, in groups and with a search. Compose
 * `ShortcutsDialog.Trigger` and `ShortcutsDialog.Content` inside the root.
 */
export const ShortcutsDialog: ShortcutsDialogComponent = Object.assign(Root, {
  Trigger: Dialog.Trigger,
  Content,
})
