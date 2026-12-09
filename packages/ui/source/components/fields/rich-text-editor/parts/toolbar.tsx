import type { ReactElement } from 'react'

import { Toolbar as ToolbarPrimitive } from '../../../actions/toolbar/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useRichTextContext } from '../context.js'
import type { RichTextToolbarProps } from '../types.js'

import { Color } from './color.js'
import { keepSelection } from './control.js'
import { Align, Clear, Emoji, History, Marks, Source } from './controls.js'
import { Image } from './image.js'
import { Link } from './link.js'
import { BlockType, Insert } from './menus.js'

export function Toolbar({ children, className }: RichTextToolbarProps): ReactElement {
  const { format, labels } = useRichTextContext()

  return (
    <ToolbarPrimitive
      aria-label={labels.toolbar}
      className={classNames('m4x-rich-text-editor__toolbar', className)}
      onMouseDown={keepSelection}
    >
      {children ?? (
        <>
          <History />
          <ToolbarPrimitive.Separator />
          <BlockType />
          <Marks />
          <Clear />
          {format !== 'markdown' && (
            <>
              <ToolbarPrimitive.Separator />
              <Color />
              <Align />
            </>
          )}
          <ToolbarPrimitive.Separator />
          <Link />
          <Image />
          <Insert />
          <Emoji />
          <ToolbarPrimitive.Separator />
          <Source />
        </>
      )}
    </ToolbarPrimitive>
  )
}
