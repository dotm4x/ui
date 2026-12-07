import { Popover as BasePopover } from '@base-ui/react/popover'
import { $toggleLink } from '@lexical/link'
import { FORMAT_TEXT_COMMAND } from 'lexical'
import { type ReactElement, useEffect, useState } from 'react'

import {
  Bold,
  Code,
  Hyperlink,
  Italic,
  Strikethrough,
  type TIconComponent,
} from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { FloatingPopup } from '../../../internal/primitives/floating-popup/floating-popup.js'
import { Toolbar } from '../../toolbar/index.js'
import { useRichTextContext } from '../context.js'
import type { TRichTextMark, TRichTextPartProps } from '../types.js'

import { Control, keepSelection } from './control.js'
import { LinkForm } from './link.js'

const bubbleMarks: readonly [TRichTextMark, TIconComponent][] = [
  ['bold', Bold],
  ['italic', Italic],
  ['strikethrough', Strikethrough],
  ['code', Code],
]

/** The rectangle of the text selected inside an element, if there is any. */
function getSelectedArea(element: HTMLElement | null): DOMRect | undefined {
  const selection = element?.ownerDocument.getSelection()

  if (!element || !selection || selection.isCollapsed || selection.rangeCount === 0) {
    return undefined
  }

  const range = selection.getRangeAt(0)

  if (!element.contains(range.commonAncestorContainer)) {
    return undefined
  }

  // A range of a document that is not laid out has no rectangle.
  return typeof range.getBoundingClientRect === 'function'
    ? range.getBoundingClientRect()
    : undefined
}

/** The marks and the link, beside the text people select. */
export function BubbleMenu({ className }: TRichTextPartProps): ReactElement | null {
  const { editable, editor, labels, selection, source } = useRichTextContext()
  const [area, setArea] = useState<DOMRect | undefined>(undefined)
  const [linking, setLinking] = useState(false)

  useEffect(() => {
    // While the address is typed the selection leaves the text, and the menu stays.
    if (linking) {
      return undefined
    }

    const follow = () => {
      setArea(getSelectedArea(editor.getRootElement()))
    }

    document.addEventListener('selectionchange', follow)
    // Scrolling moves the text under the menu.
    document.addEventListener('scroll', follow, true)

    return () => {
      document.removeEventListener('selectionchange', follow)
      document.removeEventListener('scroll', follow, true)
    }
  }, [editor, linking])

  if (!area || !editable || source) {
    return null
  }

  const close = () => {
    setLinking(false)
    setArea(undefined)
  }

  return (
    <BasePopover.Root
      open
      onOpenChange={(open) => {
        if (!open) {
          close()
        }
      }}
    >
      <FloatingPopup
        Portal={BasePopover.Portal}
        Positioner={BasePopover.Positioner}
        Popup={BasePopover.Popup}
        placement={{ side: 'top', align: 'center', sideOffset: 8 }}
        positionerClassName="frontier-rich-text-editor__positioner"
        positionerProps={{ anchor: { getBoundingClientRect: () => area } }}
        popupProps={{
          'aria-label': labels.selection,
          className: classNames(
            'frontier-rich-text-editor__bubble',
            linking && 'frontier-floating-surface',
            className,
          ),
          finalFocus: false,
          initialFocus: false,
          children: linking ? (
            <LinkForm onDone={close} />
          ) : (
            <Toolbar
              aria-label={labels.selection}
              className="frontier-rich-text-editor__marks"
              onMouseDown={keepSelection}
            >
              {bubbleMarks.map(([mark, Icon]) => (
                <Control
                  key={mark}
                  label={labels.marks[mark]}
                  pressed={selection.marks.includes(mark)}
                  onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, mark)
                  }}
                >
                  <Icon />
                </Control>
              ))}
              <Control
                label={selection.link ? labels.removeLink : labels.link}
                pressed={selection.link !== ''}
                onClick={() => {
                  if (selection.link) {
                    editor.update(() => {
                      $toggleLink(null)
                    })
                  } else {
                    setLinking(true)
                  }
                }}
              >
                <Hyperlink />
              </Control>
            </Toolbar>
          ),
        }}
      />
    </BasePopover.Root>
  )
}
