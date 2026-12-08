import type { ComponentPropsWithoutRef, ReactNode } from 'react'

/** Props for {@link Menubar}. */
export type MenubarProps = Omit<ComponentPropsWithoutRef<'div'>, 'className'> & {
  className?: string | undefined
  /**
   * Whether the arrow keys go from the last menu back to the first.
   * @default true
   */
  loopFocus?: boolean | undefined
  /**
   * Whether every menu of the bar is turned off.
   * @default false
   */
  disabled?: boolean | undefined
}

/** One menu of the bar: its name, and what it holds. */
export interface MenubarMenuProps {
  /** The name shown in the bar. */
  label: ReactNode
  /** The items, groups and separators of the menu. */
  children: ReactNode
  /**
   * Whether this menu can not be opened.
   * @default false
   */
  disabled?: boolean | undefined
}
