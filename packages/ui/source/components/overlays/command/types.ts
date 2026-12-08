import type { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import type { InputProps } from '../../fields/input/input.js'
import type { DialogSize } from '../dialog/dialog.js'

/** A runnable command. `value` identifies it; `label` is shown and matched against the query. */
export interface CommandItem {
  /**
   * Identifies the command.
   */
  value: string
  /**
   * Text shown and matched against the query.
   */
  label: string
  /** Secondary text shown below the label and matched against the query. */
  description?: string | undefined
  /** Extra search terms that match the query without being displayed. */
  keywords?: readonly string[] | undefined
  /** Icon shown before the label. Decorative, so it is hidden from assistive technology. */
  icon?: ReactNode | undefined
  /** Key labels shown after the item, for example `['⌘', 'S']`. */
  shortcut?: readonly string[] | undefined
  /**
   * Keeps the command visible but unavailable.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Runs when the item is chosen. Chosen items close a `Command.Dialog` before this runs. */
  onSelect?: (() => void | Promise<void>) | undefined
}

/** A labeled set of commands rendered under a group heading. */
export interface CommandGroup {
  label: string
  items: readonly CommandItem[]
}

/** Decides whether an item matches the current query. Return `true` to show the item. */
export type CommandFilter = (item: CommandItem, query: string) => boolean

/** Props for the inline `Command` root. `items` is either a flat list or a list of groups. */
export interface CommandProps {
  /**
   * The commands, as a flat list or as groups. See the fields below.
   */
  items: readonly CommandItem[] | readonly CommandGroup[]
  /**
   * Replaces the default filter, which requires every whitespace-separated term to match.
   * @default every term matches
   */
  filter?: CommandFilter | undefined
  /**
   * The most commands shown at once. The rest are still found by searching. Set it for a long list,
   * which is otherwise rendered whole.
   * @default no limit
   */
  limit?: number | undefined
  /**
   * The parts, such as `Command.Input`, `Command.List`, and `Command.Empty`.
   */
  children?: ReactNode | undefined
}

/** Props for `Command.Dialog`, a modal command palette. */
export type CommandDialogProps = CommandProps & {
  /** Controlled open state. Omit to let the palette manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the palette opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Keyboard shortcut that toggles the palette, such as `'Mod+K'`. `Mod` is Command on
   * macOS and Control elsewhere. Pass `null` to disable it. Defaults to `'Mod+K'`.
   * @default `'Mod+K'`
   */
  shortcut?: string | null | undefined
  /**
   * Accessible name of the palette. Defaults to `'Command palette'`.
   * @default `'Command palette'`
   */
  label?: string | undefined
  /**
   * Width of the palette. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: DialogSize | undefined
}

export type CommandInputProps = Omit<
  InputProps,
  | 'children'
  | 'label'
  | 'description'
  | 'error'
  | 'invalid'
  | 'leadingIcon'
  | 'trailingIcon'
  | 'trailingIconInteractive'
>

/** Base UI props with `className` narrowed to a string, since One composes class names directly. */
type WithStringClassName<TProps extends { className?: unknown }> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type CommandListProps = Omit<
  WithStringClassName<ComponentPropsWithoutRef<typeof BaseAutocomplete.List>>,
  'children'
> & {
  /**
   * Renders each item. Defaults to a `Command.Item` per command.
   * @default a `Command.Item` each
   */
  children?: ((item: CommandItem, index: number) => ReactNode) | undefined
}

export type CommandItemProps = Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onClick'> & {
  /**
   * The command it shows.
   */
  item: CommandItem
}

export type CommandEmptyProps = ComponentPropsWithoutRef<'div'>

/** Props for `Command.Footer`, the strip under the list that says what the keys do. */
export type CommandFooterProps = ComponentPropsWithoutRef<'div'>

export type CommandGroupProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseAutocomplete.Group>
>

export type CommandGroupLabelProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseAutocomplete.GroupLabel>
>

export type CommandSeparatorProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseAutocomplete.Separator>
>

export type CommandRootProps = CommandProps & {
  /**
   * Called when the item is chosen.
   */
  onItemSelect?: () => void
}
