import { type ReactElement, useState } from 'react'

import { Palette } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { Toolbar } from '../../../actions/toolbar/index.js'
import { Stack } from '../../../layout/stack/index.js'
import { Popover } from '../../../overlays/popover/index.js'
import { ColorPanel } from '../../color-panel/index.js'
import { useRichTextContext } from '../context.js'
import { setColor } from '../helpers/commands.js'

// These colors become part of the document, so they are values and not theme tokens.
const textColors = ['#6b7280', '#dc2626', '#ea580c', '#16a34a', '#2563eb', '#9333ea']
const highlights = ['#fef08a', '#fed7aa', '#bbf7d0', '#bfdbfe', '#e9d5ff', '#fbcfe8']

/** The color of the text and behind it. Markdown cannot hold them, so it is left out there. */
export function Color(): ReactElement | null {
  const { editable, editor, format, labels, selection, source } = useRichTextContext()
  const [open, setOpen] = useState(false)

  if (format === 'markdown') {
    return null
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Toolbar.Button
          aria-label={labels.color}
          className="m4x-rich-text-editor__control"
          disabled={!editable || source}
          render={<Button size="icon-small" variant="ghost" />}
        >
          <Palette />
        </Toolbar.Button>
      </Popover.Trigger>
      <Popover.Content align="start" aria-label={labels.color}>
        <Stack gap={3}>
          <span aria-hidden="true">{labels.color}</span>
          <ColorPanel.Swatches
            colors={textColors}
            label={labels.color}
            value={selection.color || 'transparent'}
            onValueChange={(color) => {
              setColor(editor, 'color', color)
            }}
          />
          <span aria-hidden="true">{labels.highlight}</span>
          <ColorPanel.Swatches
            colors={highlights}
            label={labels.highlight}
            value={selection.highlight || 'transparent'}
            onValueChange={(color) => {
              setColor(editor, 'background-color', color)
            }}
          />
          <Button
            size="small"
            variant="ghost"
            onClick={() => {
              setColor(editor, 'color', '')
              setColor(editor, 'background-color', '')
              setOpen(false)
            }}
          >
            {labels.removeColor}
          </Button>
        </Stack>
      </Popover.Content>
    </Popover>
  )
}
