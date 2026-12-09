import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from 'react'

import type { ButtonProps } from '../../actions/button/index.js'
import type { TreeProps } from '../tree/types.js'

/** Props for `Sidebar`, including layout and expansion controls. */
export type SidebarRootProps = HTMLAttributes<HTMLDivElement> & {
  /** Current desktop expansion state. Mobile sheet visibility stays internal. */
  open?: boolean | undefined
  /**
   * Initial expanded state when uncontrolled. Defaults to `true`.
   * @default `true`
   */
  defaultOpen?: boolean | undefined
  /** Called whenever desktop expansion is requested to change. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Modifier shortcut key. `false` disables the shortcut; defaults to `b`.
   * @default `'b'`
   */
  keyboardShortcut?: string | false | undefined
  /**
   * Takes the height of its parent instead of the window, to live inside a frame.
   * @default `false`
   */
  contained?: boolean | undefined
  /**
   * Floats the expanded sidebar over the page instead of pushing the page aside. The page keeps
   * room for the collapsed rail, so opening and closing the sidebar never moves the content.
   * @default `false`
   */
  overlay?: boolean | undefined
  /**
   * Accessible name of the sidebar navigation landmark.
   * @default `'Sidebar'`
   */
  label?: string | undefined
  /** Sidebar sections and an optional direct `Sidebar.Inset` child. */
  children?: ReactNode | undefined
}

/** Props for the sidebar's pinned header. */
export type SidebarHeaderProps = HTMLAttributes<HTMLDivElement>

/** Props for the sidebar's brand area. */
export type SidebarBrandProps = HTMLAttributes<HTMLDivElement> & {
  /** Mark displayed beside the brand name, and alone when collapsed. */
  icon?: ReactNode | undefined
  /**
   * Content of `Sidebar.Brand`.
   */
  children?: ReactNode | undefined
}

/** Props for the sidebar's scrollable content area. */
export type SidebarContentProps = HTMLAttributes<HTMLDivElement>

/** Props for a grouped set of sidebar navigation items. */
export type SidebarGroupProps = HTMLAttributes<HTMLElement>

/** Props for a group heading. */
export type SidebarGroupLabelProps = HTMLAttributes<HTMLHeadingElement>

/** Props for an icon-only action beside a group heading. */
export type SidebarGroupActionProps = Omit<ButtonProps, 'variant' | 'size' | 'aria-label'> & {
  /** Accessible name describing the action. */
  'aria-label': string
}

/** Props for the content region inside a group. */
export type SidebarGroupContentProps = HTMLAttributes<HTMLDivElement>

/** Props for a semantic list of sidebar items. */
export type SidebarMenuProps = HTMLAttributes<HTMLUListElement>

/** Props for an item in a sidebar menu. */
export type SidebarMenuItemProps = HTMLAttributes<HTMLLIElement>

export type SidebarItemLabelProps =
  | { children: string; label?: string }
  | {
      /**
       * Name of the entry.
       */
      children: ReactNode /**
       * Accessible name, required when the content is not text.
       */
      label: string
    }

/** Props for a navigational item. `href` renders an anchor; without it, a button is rendered. */
export type SidebarItemProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick'> & {
  /** Destination for a native anchor. Omit to render an action button. */
  href?: string | undefined
  /** Optional Lucide icon or other mark displayed before the label. */
  icon?: ReactNode | undefined
  /**
   * Marks the current destination with `aria-current="page"`.
   * @default `false`
   */
  active?: boolean | undefined
  /**
   * Custom tooltip for icon-only mode; string labels are used by default.
   * @default label
   */
  tooltip?: string | undefined
  /** Accessible label for non-text children and tooltip text in icon-only mode. */
  label?: string | undefined
  /**
   * Prevents activation.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Link target when `href` is provided. */
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'] | undefined
  /** Link relationship when `href` is provided. */
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel'] | undefined
  /**
   * Button type when `href` is omitted. Defaults to `button`.
   * @default `'button'`
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] | undefined
  /** Called when the item is activated. */
  onClick?: MouseEventHandler<HTMLElement> | undefined
} & SidebarItemLabelProps

/** Props for an icon-only action beside a menu item. */
export type SidebarMenuActionProps = Omit<ButtonProps, 'variant' | 'size' | 'aria-label'> & {
  /** Accessible name describing the action. */
  'aria-label': string
}

/** Props for a count or status badge beside a menu item. */
export type SidebarMenuBadgeProps = HTMLAttributes<HTMLSpanElement>

/** Props for a collapsible nested navigation group. */
export type SidebarSubmenuProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Visible label and accessible name for the disclosure button. */
  label: string
  /** Optional Lucide icon or other mark displayed before the label. */
  icon?: ReactNode | undefined
  /** Current expanded state. Pass `onOpenChange` to control it. */
  open?: boolean | undefined
  /**
   * Initial expanded state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called whenever the nested navigation state is requested to change. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Content of `Sidebar.Submenu`.
   */
  children?: ReactNode | undefined
}

/** Props for a nested navigation item. */
export type SidebarSubmenuItemProps = SidebarItemProps

/**
 * Props for `Sidebar.Tree`, which inherits the sidebar's collapsed state and
 * handles compact branch clicks itself.
 */
export type SidebarTreeProps = Omit<TreeProps, 'compact' | 'onCompactBranchClick'>

/** Props for the sidebar's pinned footer. */
export type SidebarFooterProps = HTMLAttributes<HTMLDivElement>

/** Props for the sidebar toggle button. */
export interface SidebarTriggerProps {
  /** Accessible name override. The default describes the next state. */
  'aria-label'?: string | undefined
  /** Called after the trigger is activated. */
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  /**
   * Content of `Sidebar.Trigger`.
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Id of the element.
   */
  id?: string | undefined
  /**
   * Native title of the element.
   */
  title?: string | undefined
  /**
   * Native type of the button.
   * @default `'button'`
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] | undefined
}

/** Props for the narrow sidebar toggle rail. */
export interface SidebarRailProps {
  /**
   * Accessible name override.
   * @default `'Toggle sidebar'`
   */
  'aria-label'?: string | undefined
  /** Called after the rail is activated. */
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Id of the element.
   */
  id?: string | undefined
  /**
   * Native title of the element.
   */
  title?: string | undefined
  /**
   * Native type of the button.
   * @default `'button'`
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] | undefined
}

/** Props for the main content area adjacent to the sidebar. */
export type SidebarInsetProps = HTMLAttributes<HTMLDivElement>
