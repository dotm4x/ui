import { Menu as BaseMenu } from '@base-ui/react/menu'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import {
  createContext,
  forwardRef,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { isPinned } from '../../internal/helpers/is-pinned.js'
import { mark } from '../../internal/helpers/mark.js'
import { usePortalContainer } from '../../internal/helpers/portal-container.js'
import { useTravel } from '../../internal/helpers/use-travel.js'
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

/** What the one popup shows: the items of a menu, and which menu they are. */
interface Shown {
  id: string
  items: ReactNode
}

const handleContext = createContext<ReturnType<typeof BaseMenu.createHandle<Shown>> | null>(null)

const trigger = '.m4x-menubar__trigger'

function MenubarPopup({
  shown,
  pinned,
}: {
  shown: Shown | undefined
  pinned: boolean
}): ReactElement {
  const portal = usePortalContainer()
  const travel = useTravel(shown?.id)

  return (
    <BaseMenu.Portal {...portal}>
      <BaseMenu.Positioner
        align="start"
        className="m4x-menu__positioner m4x-morph-positioner"
        data-travel={travel}
        positionMethod={pinned ? 'fixed' : 'absolute'}
        sideOffset={8}
      >
        <BaseMenu.Popup className="m4x-menu__popup m4x-menubar__popup m4x-floating-surface m4x-morph-popup">
          <BaseMenu.Viewport className="m4x-morph-viewport">
            <div className="m4x-menubar__content">
              <StaggerOptions />
              <AnimatedHighlight />
              {shown?.items}
            </div>
          </BaseMenu.Viewport>
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

const MenubarRoot = forwardRef<HTMLDivElement, MenubarProps>(function MenubarRoot(
  { children, className, onPointerOver, onPointerLeave, onFocus, ...props },
  ref,
) {
  // One popup for the whole bar, so it travels from menu to menu instead of closing and opening.
  const [handle] = useState(() => BaseMenu.createHandle<Shown>())
  const [pinned, setPinned] = useState(false)

  return (
    <handleContext.Provider value={handle}>
      <BaseMenubar
        {...props}
        ref={ref}
        className={classNames('m4x-menubar', className)}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          setPinned(isPinned(event.currentTarget))
          mark(event.currentTarget, event.target, trigger)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          setPinned(isPinned(event.currentTarget))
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
          {({ payload }) => <MenubarPopup pinned={pinned} shown={payload} />}
        </BaseMenu.Root>
      </BaseMenubar>
    </handleContext.Provider>
  )
})

function MenubarMenu({ label, children, disabled = false }: MenubarMenuProps): ReactElement {
  const handle = useContext(handleContext)
  const id = useId()

  if (!handle) {
    throw new Error('Menubar.Menu must be inside a Menubar')
  }

  return (
    <BaseMenu.Trigger
      className="m4x-menubar__trigger"
      disabled={disabled}
      handle={handle}
      payload={{ id, items: children }}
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
