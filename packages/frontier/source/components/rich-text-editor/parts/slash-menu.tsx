import {
  LexicalTypeaheadMenuPlugin,
  MenuOption,
  useBasicTypeaheadTriggerMatch,
} from '@lexical/react/LexicalTypeaheadMenuPlugin'
import { type ReactElement, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'

import { classNames } from '../../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useRichTextContext } from '../context.js'
import { insertRule, insertTable, setBlock } from '../helpers/commands.js'
import type { TRichTextPartProps } from '../types.js'

import { blocks } from './menus.js'

class CommandOption extends MenuOption {
  public constructor(
    public readonly label: string,
    public readonly run: () => void,
  ) {
    super(label)
  }
}

/** A list of blocks that opens when people type `/`. */
export function SlashMenu({ className }: TRichTextPartProps): ReactElement {
  const { editor, labels } = useRichTextContext()
  const [query, setQuery] = useState('')
  const trigger = useBasicTypeaheadTriggerMatch('/', { minLength: 0 })

  const options = useMemo(() => {
    const all = [
      ...blocks.map(
        (block) =>
          new CommandOption(labels.blocks[block], () => {
            setBlock(editor, block, 'paragraph')
          }),
      ),
      new CommandOption(labels.rule, () => {
        insertRule(editor)
      }),
      new CommandOption(labels.table, () => {
        insertTable(editor)
      }),
    ]
    const wanted = query.toLowerCase()

    return all.filter((option) => option.label.toLowerCase().includes(wanted))
  }, [editor, labels, query])

  return (
    <LexicalTypeaheadMenuPlugin<CommandOption>
      options={options}
      triggerFn={trigger}
      onQueryChange={(next) => {
        setQuery(next ?? '')
      }}
      onSelectOption={(option, typed, close) => {
        typed?.remove()
        close()
        option.run()
      }}
      menuRenderFn={(anchor, { selectedIndex, selectOptionAndCleanUp, setHighlightedIndex }) =>
        anchor.current && options.length > 0
          ? createPortal(
              <div
                className={classNames(
                  'frontier-rich-text-editor__slash',
                  'frontier-floating-surface',
                  'frontier-option-popup',
                  className,
                )}
              >
                <AnimatedHighlight />
                <ul aria-label={labels.slashMenu} className="frontier-option-list" role="listbox">
                  {options.map((option, index) => (
                    <li
                      key={option.key}
                      ref={(element) => {
                        option.setRefElement(element)
                      }}
                      aria-selected={selectedIndex === index}
                      className="frontier-option"
                      data-highlighted={selectedIndex === index ? '' : undefined}
                      id={`typeahead-item-${String(index)}`}
                      role="option"
                      onClick={() => {
                        selectOptionAndCleanUp(option)
                      }}
                      onMouseDown={(event) => {
                        event.preventDefault()
                      }}
                      onMouseEnter={() => {
                        setHighlightedIndex(index)
                      }}
                    >
                      <span className="frontier-option__text">{option.label}</span>
                    </li>
                  ))}
                </ul>
              </div>,
              anchor.current,
            )
          : null
      }
    />
  )
}
