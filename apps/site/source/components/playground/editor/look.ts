import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import type { Extension } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { tags } from '@lezer/highlight'

// The editor takes the tokens of the site, so it follows its light and dark by itself. The colors
// of the code are in playground.css.
const colors = HighlightStyle.define([
  { tag: [tags.keyword, tags.operatorKeyword, tags.modifier], color: 'var(--_syntax-keyword)' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--_syntax-string)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--_syntax-number)' },
  { tag: [tags.typeName, tags.className, tags.tagName], color: 'var(--_syntax-type)' },
  {
    tag: [tags.function(tags.variableName), tags.definition(tags.variableName)],
    color: 'var(--_syntax-function)',
  },
  { tag: [tags.propertyName, tags.attributeName], color: 'var(--_syntax-property)' },
  { tag: [tags.comment], color: 'var(--m4x-color-text-muted)', fontStyle: 'italic' },
  { tag: [tags.punctuation, tags.bracket, tags.operator], color: 'var(--m4x-color-text-muted)' },
])

const popup = {
  border: 'var(--m4x-border-width) solid var(--m4x-color-border-strong)',
  borderRadius: 'var(--m4x-radius-md)',
  background: 'var(--m4x-color-surface-floating)',
  color: 'var(--m4x-color-text)',
  boxShadow: 'var(--m4x-shadow-md)',
}

const surface = EditorView.theme({
  '&': { background: 'var(--m4x-color-surface)', color: 'var(--m4x-color-text)' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--m4x-font-family-mono)', lineHeight: '1.7' },
  '.cm-content': { caretColor: 'var(--m4x-color-text)', paddingBlock: 'var(--m4x-spacing-3)' },
  '.cm-cursor': { borderLeftColor: 'var(--m4x-color-text)' },
  '.cm-gutters': {
    border: 'none',
    background: 'var(--m4x-color-surface)',
    color: 'var(--m4x-color-text-subtle)',
  },
  '.cm-activeLine, .cm-activeLineGutter': {
    background: 'color-mix(in srgb, var(--m4x-color-text) 4%, transparent)',
  },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground':
    { background: 'color-mix(in srgb, var(--m4x-color-info) 28%, transparent)' },
  '.cm-matchingBracket': {
    background: 'var(--m4x-color-surface-active)',
    borderRadius: 'var(--m4x-radius-xs)',
  },
  '.cm-tooltip': { ...popup, overflow: 'hidden' },
  '.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--m4x-font-family-mono)' },
  '.cm-tooltip-autocomplete > ul > li': { padding: '2px var(--m4x-spacing-2)' },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    background: 'var(--m4x-color-surface-active)',
    color: 'var(--m4x-color-text)',
  },
  '.cm-completionDetail': { color: 'var(--m4x-color-text-muted)', fontStyle: 'normal' },
  '.cm-diagnostic': { fontFamily: 'var(--m4x-font-family)' },
  '.cm-panels': { background: 'var(--m4x-color-surface-raised)', color: 'var(--m4x-color-text)' },
})

export const look: Extension = [surface, syntaxHighlighting(colors)]
