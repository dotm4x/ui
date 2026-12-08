import { Menu as BaseMenu } from '@base-ui/react/menu'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import {
  createContext,
  forwardRef,
  type ReactElement,
  type ReactNode,
  useContext,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { mark } from '../../internal/helpers/mark.js'
import { usePortalContainer } from '../../internal/helpers/portal-container.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'
import { StaggerOptions } from '../../internal/primitives/stagger-options/stagger-options.js'
import { DropdownMenu } from '../dropdown-menu/dropdown-menu.js'

import type { MenubarMenuProps, MenubarProps } from './types.js'

import '../../internal/primitives/menu/menu.css'
import '../../internal/styles/floating-surface.css'
import '../../internal/styles/option-list.css'
import '../../internal/styles/morph.css'
import './menubar.css'

export type { MenubarMenuProps, MenubarProps } from './types.js'

const handleContext = createContext<ReturnType<typeof BaseMenu.createHandle<ReactNode>> | null>(
  null,
)

const trigger = '.frontier-menubar__trigger'

const MenubarRoot = forwardRef<HTMLDivElement, MenubarProps>(function MenubarRoot(
  { children, className, onPointerOver, onPointerLeave, ...props },
  ref,
) {
  // One popup for the whole bar, so it travels from menu to menu instead of closing and opening.
  const [handle] = useState(() => BaseMenu.createHandle<ReactNode>())
  const portal = usePortalContainer()

  return (
    <handleContext.Provider value={handle}>
      <BaseMenubar
        {...props}
        ref={ref}
        className={classNames('frontier-menubar', className)}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          mark(event.currentTarget, event.target, trigger)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          mark(event.currentTarget, null, trigger)
        }}
      >
        <AnimatedHighlight
          attributes={['data-highlighted', 'data-popup-open']}
          selector={`${trigger}:is([data-highlighted], [data-popup-open])`}
        />
        {children}
        <BaseMenu.Root handle={handle}>
          {({ payload }) => (
            <BaseMenu.Portal {...portal}>
              <BaseMenu.Positioner
                align="start"
                className="frontier-menu__positioner frontier-morph-positioner"
                sideOffset={8}
              >
                <BaseMenu.Popup className="frontier-menu__popup frontier-menubar__popup frontier-floating-surface frontier-morph-popup">
                  <BaseMenu.Viewport className="frontier-morph-viewport">
                    <div className="frontier-menubar__content">
                      <StaggerOptions />
                      <AnimatedHighlight />
                      {payload}
                    </div>
                  </BaseMenu.Viewport>
                </BaseMenu.Popup>
              </BaseMenu.Positioner>
            </BaseMenu.Portal>
          )}
        </BaseMenu.Root>
      </BaseMenubar>
    </handleContext.Provider>
  )
})

function MenubarMenu({ label, children, disabled = false }: MenubarMenuProps): ReactElement {
  const handle = useContext(handleContext)

  if (!handle) {
    throw new Error('Menubar.Menu must be inside a Menubar')
  }

  return (
    <BaseMenu.Trigger
      className="frontier-menubar__trigger"
      disabled={disabled}
      handle={handle}
      payload={children}
    >
      {label}
    </BaseMenu.Trigger>
  )
}

export interface MenubarComponent extends React.ForwardRefExoticComponent<
  MenubarProps & React.RefAttributes<HTMLDivElement>
> {
  /** One menu of the bar. */
  Menu: typeof MenubarMenu
  /** Renders a selectable menu item. */
  Item: typeof DropdownMenu.Item
  /** Renders a menu item that toggles a checked state. */
  CheckboxItem: typeof DropdownMenu.CheckboxItem
  /** Groups radio menu items so that exactly one is selected. */
  RadioGroup: typeof DropdownMenu.RadioGroup
  /** Renders a radio menu item within a radio group. */
  RadioItem: typeof DropdownMenu.RadioItem
  /** Groups related menu items. */
  Group: typeof DropdownMenu.Group
  /** Renders the label of a menu group. */
  GroupLabel: typeof DropdownMenu.GroupLabel
  /** Renders a line separator between menu items or groups. */
  Separator: typeof DropdownMenu.Separator
  /** Renders a nested submenu. */
  Submenu: typeof DropdownMenu.Submenu
  /** Renders the item that opens a submenu. */
  SubmenuTrigger: typeof DropdownMenu.SubmenuTrigger
  /** Renders the popup of a submenu. */
  SubmenuContent: typeof DropdownMenu.Content
}

/**
 * A row of menus, as at the top of a desktop application. Once one is open, pointing at or arrowing
 * to another moves the same popup there. Compose it with `Menubar.Menu` and the item parts.
 */
export const Menubar: MenubarComponent = Object.assign(MenubarRoot, {
  Menu: MenubarMenu,
  Item: DropdownMenu.Item,
  CheckboxItem: DropdownMenu.CheckboxItem,
  RadioGroup: DropdownMenu.RadioGroup,
  RadioItem: DropdownMenu.RadioItem,
  Group: DropdownMenu.Group,
  GroupLabel: DropdownMenu.GroupLabel,
  Separator: DropdownMenu.Separator,
  Submenu: DropdownMenu.Submenu,
  SubmenuTrigger: DropdownMenu.SubmenuTrigger,
  SubmenuContent: DropdownMenu.Content,
})
