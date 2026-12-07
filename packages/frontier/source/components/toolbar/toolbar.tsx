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

type WithClassName<TProps> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

/** Props for the toolbar. Give it a name with `aria-label` or `aria-labelledby`. */
type ToolbarPropsBase = WithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Root>>

/** Props of the part, with what the base gives it. */
export type ToolbarProps = ToolbarPropsBase & {
  /**
   * Which way the controls run.
   * @default `'horizontal'`
   */
  orientation?: ToolbarPropsBase['orientation'] | undefined
  /**
   * Keeps every control from being used.
   * @default `false`
   */
  disabled?: ToolbarPropsBase['disabled'] | undefined
  /**
   * Whether the arrows go from the last control to the first.
   * @default `true`
   */
  loopFocus?: ToolbarPropsBase['loopFocus'] | undefined
}

/** Props for a button of the toolbar. `render` puts another control in its place. */
type ToolbarButtonPropsBase = WithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Button>>

/** Props of the part, with what the base gives it. */
export type ToolbarButtonProps = ToolbarButtonPropsBase & {
  /**
   * Another control in its place.
   * @default a small ghost `Button`
   */
  render?: ToolbarButtonPropsBase['render'] | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: ToolbarButtonPropsBase['disabled'] | undefined
  /**
   * Whether it keeps the focus while disabled.
   * @default `true`
   */
  focusableWhenDisabled?: ToolbarButtonPropsBase['focusableWhenDisabled'] | undefined
  /**
   * Whether what is rendered is a native button.
   */
  nativeButton?: ToolbarButtonPropsBase['nativeButton'] | undefined
}

/** Props for a field or a checkbox that takes part in the arrow key navigation. */
type ToolbarInputPropsBase = WithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Input>>

/** Props of the part, with what the base gives it. */
export type ToolbarInputProps = ToolbarInputPropsBase & {
  /**
   * Another control in its place.
   * @default a small ghost `Button`
   */
  render?: ToolbarInputPropsBase['render'] | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: ToolbarInputPropsBase['disabled'] | undefined
  /**
   * Whether it keeps the focus while disabled.
   * @default `true`
   */
  focusableWhenDisabled?: ToolbarInputPropsBase['focusableWhenDisabled'] | undefined
}

/** Props for a link of the toolbar. */
export type ToolbarLinkProps = WithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Link>>

/** Props for a group of related items. */
export type ToolbarGroupProps = WithClassName<ComponentPropsWithoutRef<typeof BaseToolbar.Group>>

/** Props for the line between groups. */
export type ToolbarSeparatorProps = WithClassName<
  ComponentPropsWithoutRef<typeof BaseToolbar.Separator>
>

/** Props for the holder of a control that uses the arrow keys itself. */
export type ToolbarWidgetProps = HTMLAttributes<HTMLDivElement>

const ToolbarRoot = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { className, ...props },
  ref,
) {
  return (
    <BaseToolbar.Root {...props} ref={ref} className={classNames('frontier-toolbar', className)} />
  )
})

const ToolbarButton = forwardRef<HTMLButtonElement, ToolbarButtonProps>(function ToolbarButton(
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

const ToolbarInput = forwardRef<HTMLInputElement, ToolbarInputProps>(function ToolbarInput(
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

const ToolbarLink = forwardRef<HTMLAnchorElement, ToolbarLinkProps>(function ToolbarLink(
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

const ToolbarGroup = forwardRef<HTMLDivElement, ToolbarGroupProps>(function ToolbarGroup(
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

const ToolbarSeparator = forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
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

const ToolbarWidget = forwardRef<HTMLDivElement, ToolbarWidgetProps>(function ToolbarWidget(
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

type ToolbarRootComponent = ForwardRefExoticComponent<ToolbarProps & RefAttributes<HTMLDivElement>>

/** The toolbar and its parts. */
export interface ToolbarComponent extends ToolbarRootComponent {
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
export const Toolbar: ToolbarComponent = Object.assign(ToolbarRoot, {
  Button: ToolbarButton,
  Group: ToolbarGroup,
  Input: ToolbarInput,
  Link: ToolbarLink,
  Separator: ToolbarSeparator,
  Widget: ToolbarWidget,
})
