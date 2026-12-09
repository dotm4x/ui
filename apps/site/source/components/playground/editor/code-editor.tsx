import { acceptCompletion } from '@codemirror/autocomplete'
import { indentWithTab, redo, redoDepth, selectAll, undo, undoDepth } from '@codemirror/commands'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import { EditorState, type Extension, Prec } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { ContextMenu, Shortcut } from '@dotm4x/ui'
import { basicSetup } from 'codemirror'
import { type ReactElement, useEffect, useRef } from 'react'

import { assist } from './assist.ts'
import { look } from './look.ts'
import { startTypes } from './types-client.ts'

type Action = 'undo' | 'redo' | 'cut' | 'copy' | 'paste' | 'all'

/** Where undo goes once the editor has nothing left of its own: the template before, say. */
interface Beyond {
  undo: () => void
  redo: () => void
}

const steps = {
  undo: { depth: (state: EditorState) => undoDepth(state), run: undo },
  redo: { depth: (state: EditorState) => redoDepth(state), run: redo },
}

function travel(editor: EditorView, way: 'redo' | 'undo', beyond: Beyond): boolean {
  if (steps[way].depth(editor.state) > 0) {
    return steps[way].run(editor)
  }

  beyond[way]()

  return true
}

/** What the menu of the right button does, on the editor it was opened over. */
async function perform(editor: EditorView, action: Action, beyond: Beyond): Promise<void> {
  const { from, to } = editor.state.selection.main

  if (action === 'undo' || action === 'redo') {
    travel(editor, action, beyond)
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
  onUndo,
  onRedo,
  language = 'tsx',
}: {
  value: string
  onChange: (value: string) => void
  /** Called when there is nothing left to undo in the editor itself. */
  onUndo: () => void
  onRedo: () => void
  language?: 'css' | 'tsx'
}): ReactElement {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView>(null)
  const changed = useRef(onChange)
  const beyond = useRef<Beyond>({ undo: onUndo, redo: onRedo })
  const first = useRef(value)
  const fresh = useRef<(doc: string) => EditorState>(null)
  const written = useRef(language)

  useEffect(() => {
    changed.current = onChange
    beyond.current = { undo: onUndo, redo: onRedo }
  })

  useEffect(() => {
    // Only code has types to ask about.
    const types = written.current === 'tsx' ? startTypes() : undefined
    const extensions: Extension[] = [
      basicSetup,
      // Takes the completion when its list is open, and indents otherwise. Escape and then Tab
      // leaves the editor, as CodeMirror does.
      Prec.high(
        keymap.of([
          { key: 'Tab', run: acceptCompletion },
          indentWithTab,
          { key: 'Mod-z', run: (view) => travel(view, 'undo', beyond.current) },
          { key: 'Mod-y', run: (view) => travel(view, 'redo', beyond.current) },
          { key: 'Mod-Shift-z', run: (view) => travel(view, 'redo', beyond.current) },
        ]),
      ),
      written.current === 'css' ? css() : javascript({ jsx: true, typescript: true }),
      look,
      types ? assist(types) : [],
      EditorView.contentAttributes.of({
        'aria-label': written.current === 'css' ? 'Styles' : 'Code',
      }),
      EditorView.updateListener.of((update) => {
        // A new file set from outside is a state, not a change the person made.
        if (update.docChanged) {
          changed.current(update.state.doc.toString())
        }
      }),
    ]
    const editor = new EditorView({
      parent: host.current ?? document.body,
      doc: first.current,
      extensions,
    })
    fresh.current = (doc) => EditorState.create({ doc, extensions })
    view.current = editor

    return () => {
      editor.destroy()
      types?.close()
    }
  }, [])

  useEffect(() => {
    const editor = view.current

    // Another file altogether: it starts with nothing to undo, as going back to the last one is
    // the page's to do.
    if (editor && fresh.current && editor.state.doc.toString() !== value) {
      editor.setState(fresh.current(value))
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
                    perform(editor, action, beyond.current).catch(() => undefined)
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
