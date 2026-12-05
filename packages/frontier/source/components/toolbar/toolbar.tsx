import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type RefAttributes,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Button } from '../button/button.js'

import './toolbar.css'

type TWithClassName<TProps> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

/** Props for the toolbar. Give it a name with `aria-label` or `aria-labelledby`. */
type TToolbarPropsBase = TWithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Root>>

/** Props of the part, with what the base gives it. */
export type TToolbarProps = TToolbarPropsBase & {
  /**
   * Which way the controls run.
   * @default `'horizontal'`
   */
  orientation?: TToolbarPropsBase['orientation'] | undefined
  /**
   * Keeps every control from being used.
   * @default `false`
   */
  disabled?: TToolbarPropsBase['disabled'] | undefined
  /**
   * Whether the arrows go from the last control to the first.
   * @default `true`
   */
  loopFocus?: TToolbarPropsBase['loopFocus'] | undefined
}

/** Props for a button of the toolbar. `render` puts another control in its place. */
type TToolbarButtonPropsBase = TWithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Button>>

/** Props of the part, with what the base gives it. */
export type TToolbarButtonProps = TToolbarButtonPropsBase & {
  /**
   * Another control in its place.
   * @default a small ghost `Button`
   */
  render?: TToolbarButtonPropsBase['render'] | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: TToolbarButtonPropsBase['disabled'] | undefined
  /**
   * Whether it keeps the focus while disabled.
   * @default `true`
   */
  focusableWhenDisabled?: TToolbarButtonPropsBase['focusableWhenDisabled'] | undefined
  /**
   * Whether what is rendered is a native button.
   */
  nativeButton?: TToolbarButtonPropsBase['nativeButton'] | undefined
}

/** Props for a field or a checkbox that takes part in the arrow key navigation. */
type TToolbarInputPropsBase = TWithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Input>>

/** Props of the part, with what the base gives it. */
export type TToolbarInputProps = TToolbarInputPropsBase & {
  /**
   * Another control in its place.
   * @default a small ghost `Button`
   */
  render?: TToolbarInputPropsBase['render'] | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: TToolbarInputPropsBase['disabled'] | undefined
  /**
   * Whether it keeps the focus while disabled.
   * @default `true`
   */
  focusableWhenDisabled?: TToolbarInputPropsBase['focusableWhenDisabled'] | undefined
}

/** Props for a link of the toolbar. */
export type TToolbarLinkProps = TWithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Link>>

/** Props for a group of related items. */
export type TToolbarGroupProps = TWithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Group>>

/** Props for the line between groups. */
export type TToolbarSeparatorProps = TWithClassName<
  ComponentPropsWithoutRef<typeof BaseToolbar.Separator>
>

/** Props for the holder of a control that uses the arrow keys itself. */
export type TToolbarWidgetProps = HTMLAttributes<HTMLDivElement>

const ToolbarRoot = forwardRef<HTMLDivElement, TToolbarProps>(function Toolbar(
  { className, ...props },
  ref,
) {
  return (
    <BaseToolbar.Root {...props} ref={ref} className={classNames('frontier-toolbar', className)} />
  )
})

const ToolbarButton = forwardRef<HTMLButtonElement, TToolbarButtonProps>(function ToolbarButton(
  { className, render = <Button size="small" variant="ghost" />, ...props },
  ref,
) {
  return (
    <BaseToolbar.Button
      {...props}
      ref={ref}
      className={classNames('frontier-toolbar__button', className)}
      render={render}
    />
  )
})

const ToolbarInput = forwardRef<HTMLInputElement, TToolbarInputProps>(function ToolbarInput(
  { className, ...props },
  ref,
) {
  return (
    <BaseToolbar.Input
      {...props}
      ref={ref}
      className={classNames('frontier-toolbar__input', className)}
    />
  )
})

const ToolbarLink = forwardRef<HTMLAnchorElement, TToolbarLinkProps>(function ToolbarLink(
  { className, ...props },
  ref,
) {
  return (
    <BaseToolbar.Link
      {...props}
      ref={ref}
      className={classNames('frontier-toolbar__link', className)}
    />
  )
})

const ToolbarGroup = forwardRef<HTMLDivElement, TToolbarGroupProps>(function ToolbarGroup(
  { className, ...props },
  ref,
) {
  return (
    <BaseToolbar.Group
      {...props}
      ref={ref}
      className={classNames('frontier-toolbar__group', className)}
    />
  )
})

const ToolbarSeparator = forwardRef<HTMLDivElement, TToolbarSeparatorProps>(
  function ToolbarSeparator({ className, ...props }, ref) {
    return (
      <BaseToolbar.Separator
        {...props}
        ref={ref}
        className={classNames('frontier-toolbar__separator', className)}
      />
    )
  },
)

const ownKeys = new Set(['ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'End', 'Home'])

const ToolbarWidget = forwardRef<HTMLDivElement, TToolbarWidgetProps>(function ToolbarWidget(
  { className, onKeyDown, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-toolbar__widget', className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)

        // These keys stay with the control inside: the toolbar would move the focus away with them.
        if (ownKeys.has(event.key)) {
          event.stopPropagation()
        }
      }}
    />
  )
})

type TToolbarRootComponent = ForwardRefExoticComponent<
  TToolbarProps & RefAttributes<HTMLDivElement>
>

/** The toolbar and its parts. */
export interface TToolbarComponent extends TToolbarRootComponent {
  Button: typeof ToolbarButton
  Group: typeof ToolbarGroup
  Input: typeof ToolbarInput
  Link: typeof ToolbarLink
  Separator: typeof ToolbarSeparator
  Widget: typeof ToolbarWidget
}

/**
 * A row, or a column, of controls that work on the same thing. It is one stop for Tab, and the
 * arrow keys move between its items. A `ToggleGroup` joins it by itself. `Button` takes a `Toggle`,
 * a `Select.Trigger`, or the trigger of a menu or a popover; `Input` takes a field, a checkbox, or a
 * switch; and `Widget` holds a control that uses the arrow keys, such as a slider. It is built on
 * Base UI.
 */
export const Toolbar: TToolbarComponent = Object.assign(ToolbarRoot, {
  Button: ToolbarButton,
  Group: ToolbarGroup,
  Input: ToolbarInput,
  Link: ToolbarLink,
  Separator: ToolbarSeparator,
  Widget: ToolbarWidget,
})
