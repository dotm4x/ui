import { acceptCompletion } from '@codemirror/autocomplete'
import { indentWithTab, redo, selectAll, undo, undoDepth } from '@codemirror/commands'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import { Annotation, Prec, Transaction } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { ContextMenu, Shortcut } from '@dotm4x/ui'
import { basicSetup } from 'codemirror'
import { type ReactElement, useEffect, useRef } from 'react'

import { assist } from './assist.ts'
import { look } from './look.ts'
import { startTypes } from './types-client.ts'

// Marks what the page puts in the editor, which is not something the person wrote.
const outside = Annotation.define<boolean>()

type Action = 'undo' | 'redo' | 'cut' | 'copy' | 'paste' | 'all'

/** What the menu of the right button does, on the editor it was opened over. */
async function perform(editor: EditorView, action: Action): Promise<void> {
  const { from, to } = editor.state.selection.main

  if (action === 'undo') {
    undo(editor)
  } else if (action === 'redo') {
    redo(editor)
  } else if (action === 'all') {
    selectAll(editor)
  } else if (action === 'paste') {
    const text = await navigator.clipboard.readText()
    editor.dispatch(editor.state.replaceSelection(text), { userEvent: 'input.paste' })
  } else if (from !== to) {
    await navigator.clipboard.writeText(editor.state.sliceDoc(from, to))

    if (action === 'cut') {
      editor.dispatch({ changes: { from, to }, userEvent: 'delete.cut' })
    }
  }

  editor.focus()
}

const items: { action: Action; label: string; keys: string }[][] = [
  [
    { action: 'undo', label: 'Undo', keys: 'Ctrl Z' },
    { action: 'redo', label: 'Redo', keys: 'Ctrl Y' },
  ],
  [
    { action: 'cut', label: 'Cut', keys: 'Ctrl X' },
    { action: 'copy', label: 'Copy', keys: 'Ctrl C' },
    { action: 'paste', label: 'Paste', keys: 'Ctrl V' },
  ],
  [{ action: 'all', label: 'Select all', keys: 'Ctrl A' }],
]

/** The file being written. `value` replaces what is typed only when it changes from outside. */
export function CodeEditor({
  value,
  onChange,
  language = 'tsx',
}: {
  value: string
  onChange: (value: string) => void
  language?: 'css' | 'tsx'
}): ReactElement {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView>(null)
  const changed = useRef(onChange)
  const first = useRef(value)
  const written = useRef(language)

  useEffect(() => {
    changed.current = onChange
  })

  useEffect(() => {
    // Only code has types to ask about.
    const types = written.current === 'tsx' ? startTypes() : undefined
    const editor = new EditorView({
      parent: host.current ?? document.body,
      doc: first.current,
      extensions: [
        basicSetup,
        // Takes the completion when its list is open, and indents otherwise. Escape and then Tab
        // leaves the editor, as CodeMirror does.
        Prec.high(keymap.of([{ key: 'Tab', run: acceptCompletion }, indentWithTab])),
        written.current === 'css' ? css() : javascript({ jsx: true, typescript: true }),
        look,
        types ? assist(types) : [],
        EditorView.contentAttributes.of({
          'aria-label': written.current === 'css' ? 'Styles' : 'Code',
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !update.transactions.some((one) => one.annotation(outside))) {
            changed.current(update.state.doc.toString())
          }
        }),
      ],
    })
    view.current = editor

    return () => {
      editor.destroy()
      types?.close()
    }
  }, [])

  useEffect(() => {
    const editor = view.current

    if (editor && editor.state.doc.toString() !== value) {
      editor.dispatch({
        changes: { from: 0, to: editor.state.doc.length, insert: value },
        // What was there before anything was typed is not something to go back to.
        annotations: [outside.of(true), Transaction.addToHistory.of(undoDepth(editor.state) > 0)],
      })
    }
  }, [value])

  return (
    <ContextMenu>
      <ContextMenu.Trigger className="playground__code">
        <div ref={host} className="playground__code-host" />
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        {items.map((group, index) => (
          <ContextMenu.Group key={group[0]?.action}>
            {index > 0 && <ContextMenu.Separator />}
            {group.map(({ action, label, keys }) => (
              <ContextMenu.Item
                key={action}
                onClick={() => {
                  const editor = view.current

                  if (editor) {
                    // A browser may refuse the clipboard; the keys still work then.
                    perform(editor, action).catch(() => undefined)
                  }
                }}
              >
                {label}
                <Shortcut>{keys}</Shortcut>
              </ContextMenu.Item>
            ))}
          </ContextMenu.Group>
        ))}
      </ContextMenu.Content>
    </ContextMenu>
  )
}
