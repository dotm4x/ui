import { Children, Fragment, isValidElement, type ReactNode } from 'react'

import { ChoicePickerGroup, ChoicePickerOption } from './parts.js'
import type { ChoicePickerGroupProps, ChoicePickerOptionProps } from './types.js'

export interface OptionGroup {
  label: string | undefined
  options: ChoicePickerOptionProps[]
  badge?: ChoicePickerGroupProps['badge']
}

/** The groups that the children declare. Options outside a group make one of their own. */
export function readGroups(children: ReactNode): OptionGroup[] {
  const loose: ChoicePickerOptionProps[] = []
  const groups: OptionGroup[] = []

  for (const child of Children.toArray(children)) {
    if (!isValidElement<ChoicePickerGroupProps & ChoicePickerOptionProps>(child)) {
      continue
    }

    if (child.type === ChoicePickerOption) {
      loose.push(child.props)
    } else if (child.type === ChoicePickerGroup) {
      const options = readGroups(child.props.children).flatMap((group) => group.options)
      groups.push({ label: child.props.label, badge: child.props.badge, options })
    } else if (child.type === Fragment) {
      for (const group of readGroups((child.props as { children?: ReactNode }).children)) {
        if (group.label === undefined) {
          loose.push(...group.options)
        } else {
          groups.push(group)
        }
      }
    }
  }

  return loose.length > 0 ? [{ label: undefined, options: loose }, ...groups] : groups
}
