import { Popover as BasePopover } from '@base-ui/react/popover'
import { $isCodeNode } from '@lexical/code-core'
import { mergeRegister } from '@lexical/utils'
import {
  $getNodeByKey,
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  BLUR_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  KEY_ARROW_DOWN_COMMAND,
  KEY_ARROW_UP_COMMAND,
  KEY_ENTER_COMMAND,
  KEY_ESCAPE_COMMAND,
  KEY_TAB_COMMAND,
  type LexicalCommand,
} from 'lexical'
import { type ReactElement, useEffect, useId, useMemo, useRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { FloatingPopup } from '../../../internal/primitives/floating-popup/floating-popup.js'
import { useRichTextContext } from '../context.js'
import { insertRule, insertTable, setBlock } from '../helpers/commands.js'
import { findCommand } from '../helpers/find-command.js'
import type { TRichTextPartProps } from '../types.js'

import { blocks } from './menus.js'

interface TCommand {
  readonly label: string
  readonly run: () => void
}

/** The command being typed, and where the caret is on the screen. */
interface TTyped {
  readonly area: DOMRect | undefined
  readonly end: number
  readonly key: string
  readonly query: string
  readonly start: number
}

function getCaretArea(): DOMRect | undefined {
  const selection = document.getSelection()

  if (!selection || selection.rangeCount === 0) {
    return undefined
  }

  const range = selection.getRangeAt(0)

  // A range of a document that is not laid out has no rectangle.
  return typeof range.getBoundingClientRect === 'function'
    ? range.getBoundingClientRect()
    : undefined
}

function $findTyped(): Omit<TTyped, 'area'> | undefined {
  const selection = $getSelection()

  if (!$isRangeSelection(selection) || !selection.isCollapsed()) {
    return undefined
  }

  const node = selection.anchor.getNode()

  // A slash in code is only a slash.
  if (!$isTextNode(node) || node.hasFormat('code') || $isCodeNode(node.getParent())) {
    return undefined
  }

  const end = selection.anchor.offset
  const found = findCommand(node.getTextContent().slice(0, end))

  return found && { ...found, end, key: node.getKey() }
}

/** A list of blocks that opens at the caret when people type `/`. */
export function SlashMenu({ className }: TRichTextPartProps): ReactElement {
  const { editable, editor, labels, source } = useRichTextContext()
  const listId = useId()
  const [typed, setTyped] = useState<TTyped | undefined>(undefined)
  const [index, setIndex] = useState(0)
  // The slash that was closed with Escape stays closed.
  const [dismissed, setDismissed] = useState('')

  const commands = useMemo<readonly TCommand[]>(
    () => [
      ...blocks.map((block) => ({
        label: labels.blocks[block],
        run: () => {
          setBlock(editor, block, 'paragraph')
        },
      })),
      {
        label: labels.rule,
        run: () => {
          insertRule(editor)
        },
      },
      {
        label: labels.table,
        run: () => {
          insertTable(editor)
        },
      },
    ],
    [editor, labels],
  )

  const wanted = typed?.query.toLowerCase() ?? ''
  const matches = commands.filter((command) => command.label.toLowerCase().includes(wanted))
  const place = typed ? `${typed.key}:${String(typed.start)}` : ''
  const open =
    typed !== undefined && editable && !source && matches.length > 0 && place !== dismissed
  // While it closes, the menu keeps what it showed and where it was.
  const last = useRef({ area: typed?.area, matches })

  if (open) {
    last.current = { area: typed.area, matches }
  }

  const shown = last.current
  const active = Math.min(index, Math.max(shown.matches.length - 1, 0))

  const choose = (command: TCommand | undefined) => {
    if (!command || !typed) {
      return
    }

    editor.update(() => {
      const node = $getNodeByKey(typed.key)

      if ($isTextNode(node)) {
        node.spliceText(typed.start, typed.end - typed.start, '', true)
      }
    })
    setTyped(undefined)
    command.run()
  }

  useEffect(
    () =>
      mergeRegister(
        editor.registerUpdateListener(({ editorState }) => {
          const found = editorState.read($findTyped, { editor })

          setTyped(found && { ...found, area: getCaretArea() })

          if (!found) {
            setDismissed('')
          }
        }),
        editor.registerCommand(
          BLUR_COMMAND,
          () => {
            setTyped(undefined)
            return false
          },
          COMMAND_PRIORITY_CRITICAL,
        ),
      ),
    [editor],
  )

  // The list starts at its first entry for each thing typed.
  useEffect(() => {
    setIndex(0)
  }, [wanted])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const on = <TEvent extends KeyboardEvent | null>(
      command: LexicalCommand<TEvent>,
      act: () => void,
    ) =>
      editor.registerCommand(
        command,
        (event) => {
          event?.preventDefault()
          act()
          return true
        },
        COMMAND_PRIORITY_CRITICAL,
      )

    const move = (step: number) => {
      setIndex((active + step + matches.length) % matches.length)
    }

    const accept = () => {
      choose(matches[active])
    }

    return mergeRegister(
      on(KEY_ARROW_DOWN_COMMAND, () => {
        move(1)
      }),
      on(KEY_ARROW_UP_COMMAND, () => {
        move(-1)
      }),
      on(KEY_ENTER_COMMAND, accept),
      on(KEY_TAB_COMMAND, accept),
      on(KEY_ESCAPE_COMMAND, () => {
        setDismissed(place)
      }),
    )
  })

  // The editing area keeps the focus, so it tells which entry is highlighted.
  useEffect(() => {
    const root = editor.getRootElement()

    if (!root || !open) {
      return undefined
    }

    const id = `${listId}-${String(active)}`
    root.setAttribute('aria-controls', listId)
    root.setAttribute('aria-activedescendant', id)
    document.getElementById(id)?.scrollIntoView({ block: 'nearest' })

    return () => {
      root.removeAttribute('aria-controls')
      root.removeAttribute('aria-activedescendant')
    }
  }, [active, editor, listId, open])

  return (
    <BasePopover.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setDismissed(place)
        }
      }}
    >
      <FloatingPopup
        Portal={BasePopover.Portal}
        Positioner={BasePopover.Positioner}
        Popup={BasePopover.Popup}
        placement={{ side: 'bottom', align: 'start', sideOffset: 6 }}
        positionerClassName="frontier-rich-text-editor__positioner"
        positionerProps={{
          anchor: {
            getBoundingClientRect: () =>
              shown.area ?? editor.getRootElement()?.getBoundingClientRect() ?? new DOMRect(),
          },
        }}
        popupProps={{
          className: classNames(
            'frontier-rich-text-editor__slash',
            'frontier-floating-surface',
            'frontier-option-popup',
            className,
          ),
          finalFocus: false,
          initialFocus: false,
          role: 'presentation',
          children: (
            <>
              <AnimatedHighlight />
              <ul
                aria-label={labels.slashMenu}
                className="frontier-option-list"
                id={listId}
                role="listbox"
              >
                {shown.matches.map((command, position) => (
                  <li
                    key={command.label}
                    aria-selected={position === active}
                    className="frontier-option"
                    data-highlighted={position === active ? '' : undefined}
                    id={`${listId}-${String(position)}`}
                    role="option"
                    onClick={() => {
                      choose(command)
                    }}
                    // The caret stays in the text while an entry is pressed.
                    onMouseDown={(event) => {
                      event.preventDefault()
                    }}
                    onMouseEnter={() => {
                      setIndex(position)
                    }}
                  >
                    <span className="frontier-option__text">{command.label}</span>
                  </li>
                ))}
              </ul>
            </>
          ),
        }}
      />
    </BasePopover.Root>
  )
}
