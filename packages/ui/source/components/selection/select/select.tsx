import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectMedia,
  SelectSeparator,
} from './parts/item.js'
import { SelectContent, SelectList } from './parts/popup.js'
import { SelectRoot } from './parts/root.js'
import { SelectSearch } from './parts/search.js'
import { SelectIcon, SelectLabel, SelectTrigger, SelectValue } from './parts/trigger.js'
import type { SelectProps } from './types.js'

import '../../internal/styles/floating-surface.css'
import '../../internal/styles/option-list.css'
import '../../fields/field/field.css'
import './select.css'

export type {
  SelectContentProps,
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectIconProps,
  SelectItemProps,
  SelectLabelProps,
  SelectListProps,
  SelectMediaProps,
  SelectProps,
  SelectSearchProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
} from './types.js'

export interface SelectComponent extends React.FC<SelectProps> {
  /** Renders the accessible label for the select. */
  Label: typeof SelectLabel
  /** Renders the trigger button for opening the select popup. */
  Trigger: typeof SelectTrigger
  /** Renders the currently selected value display. */
  Value: typeof SelectValue
  /** Renders the dropdown chevron icon. */
  Icon: typeof SelectIcon
  /** Renders the popup container for options. */
  Content: typeof SelectContent
  /** Renders the list container of options. */
  List: typeof SelectList
  /** Renders a selectable option item. */
  Item: typeof SelectItem
  /** Groups related select options. */
  Group: typeof SelectGroup
  /** Renders the label of an option group. */
  GroupLabel: typeof SelectGroupLabel
  /** Renders a line separator between options or groups. */
  Separator: typeof SelectSeparator
  /** Renders an icon or a picture at the start of an option. */
  Media: typeof SelectMedia
  /** Renders a search field that filters the options. */
  Search: typeof SelectSearch
}

/**
 * Single-selection select built on Base UI. Compose it with `Select.Trigger`,
 * `Select.Value`, `Select.Icon`, and `Select.Content`. Forwards refs to the
 * DOM element each part renders.
 */
export const Select: SelectComponent = Object.assign(SelectRoot, {
  Label: SelectLabel,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Content: SelectContent,
  List: SelectList,
  Item: SelectItem,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
  Media: SelectMedia,
  Search: SelectSearch,
})
