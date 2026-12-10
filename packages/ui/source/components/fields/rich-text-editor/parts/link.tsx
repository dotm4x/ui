import { $createLinkNode, $toggleLink } from '@lexical/link'
import { $createTextNode, type LexicalEditor } from 'lexical'
import { type ReactElement, useState } from 'react'

import { Hyperlink } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { Toolbar } from '../../../actions/toolbar/index.js'
import { Inline } from '../../../layout/inline/index.js'
import { Popover } from '../../../overlays/popover/index.js'
import { Toggle } from '../../../selection/toggle/index.js'
import { Input } from '../../input/index.js'
import { useRichTextContext } from '../context.js'
import { updateSelection } from '../helpers/commands.js'
import { toLink } from '../helpers/safe-url.js'

/** Links the selected text. Without a selection, it writes the address as a link. */
function applyLink(editor: LexicalEditor, url: string, current: string): void {
  updateSelection(editor, (selection) => {
    if (selection.isCollapsed() && !current) {
      selection.insertNodes([$createLinkNode(url).append($createTextNode(url))])
    } else {
      $toggleLink(url)
    }
  })
}

export function LinkForm({ onDone }: { onDone: () => void }): ReactElement {
  const { editor, labels, selection } = useRichTextContext()
  const [typed, setTyped] = useState(selection.link)
  const [refused, setRefused] = useState(false)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        // A form around the editor must not be submitted with this one.
        event.stopPropagation()
        const url = toLink(typed)

        if (url === undefined) {
          setRefused(true)
          return
        }

        applyLink(editor, url, selection.link)
        onDone()
      }}
    >
      <Input
        autoFocus
        error={refused ? labels.unsafeUrl : undefined}
        inputMode="url"
        label={labels.linkUrl}
        value={typed}
        onChange={(event) => {
          setTyped(event.target.value)
          setRefused(false)
        }}
      />
      <Inline wrap={false} align="stretch" justify="end">
        {selection.link && (
          <Button
            size="small"
            variant="ghost"
            onClick={() => {
              editor.update(() => {
                $toggleLink(null)
              })
              onDone()
            }}
          >
            {labels.removeLink}
          </Button>
        )}
        <Button size="small" type="submit">
          {labels.apply}
        </Button>
      </Inline>
    </form>
  )
}

export function Link(): ReactElement {
  const { editable, labels, selection, source } = useRichTextContext()
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Toolbar.Button
          aria-label={labels.link}
          className="m4x-rich-text-editor__control"
          disabled={!editable || source}
          render={<Toggle pressed={selection.link !== ''} size="small" />}
        >
          <Hyperlink />
        </Toolbar.Button>
      </Popover.Trigger>
      <Popover.Content align="start" aria-label={labels.link}>
        <LinkForm
          onDone={() => {
            setOpen(false)
          }}
        />
      </Popover.Content>
    </Popover>
  )
}
