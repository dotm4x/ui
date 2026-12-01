import type { ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { Toolbar as ToolbarPrimitive } from '../../toolbar/index.js'
import { useRichTextContext } from '../context.js'
import type { TRichTextToolbarProps } from '../types.js'

import { Color } from './color.js'
import { keepSelection } from './control.js'
import { Align, Clear, Emoji, History, Marks, Source } from './controls.js'
import { Image } from './image.js'
import { Link } from './link.js'
import { BlockType, Insert } from './menus.js'

export function Toolbar({ children, className }: TRichTextToolbarProps): ReactElement {
  const { format, labels } = useRichTextContext()

  return (
    <ToolbarPrimitive
      aria-label={labels.toolbar}
      className={classNames('frontier-rich-text-editor__toolbar', className)}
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
