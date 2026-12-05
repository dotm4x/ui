import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { motion, useReducedMotion } from 'motion/react'
import {
  forwardRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { holdInside } from '../../../internal/helpers/hold-inside.js'
import { readScale } from '../../../internal/helpers/read-scale.js'
import {
  type TSelectorBounds,
  type TSelectorDragItem,
  useSelectorDrag,
} from '../../../internal/helpers/use-selector-drag.js'
import { springSelector } from '../../../styles/motion.js'
import { tabsPanelContext } from '../context.js'
import type { TTabsListProps } from '../types.js'

function resolveIndicatorTransition(still: boolean, dragging: boolean) {
  if (still) {
    return { duration: 0 }
  }

  if (dragging) {
    return {
      left: { duration: 0 },
      top: { duration: 0 },
      width: springSelector,
      height: springSelector,
    }
  }

  return springSelector
}

export const TabsList = forwardRef<HTMLDivElement, TTabsListProps>(function TabsList(
  {
    children,
    className,
    onClickCapture,
    onPointerCancel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    ...props
  },
  ref,
) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const [indicatorBounds, setIndicatorBounds] = useState<TSelectorBounds | null>(null)
  const [verticalState, setIsVertical] = useState(false)
  const reduceMotion = useReducedMotion()
  // The indicator travels only for the person. What moves it before they touch the control, such
  // as styles or fonts arriving late, or a stored value read after loading, places it at once.
  const [engaged, setEngaged] = useState(false)

  const getItems = useCallback(() => {
    const list = listRef.current
    if (!list) {
      return []
    }

    return Array.from(list.querySelectorAll<HTMLElement>('[role="tab"][data-selector-value]')).map<
      TSelectorDragItem<string>
    >((tab) => ({
      value: tab.dataset.selectorValue ?? '',
      disabled: tab.getAttribute('aria-disabled') === 'true',
    }))
  }, [])

  const getItemElement = useCallback((value: string) => {
    const list = listRef.current
    if (!list) {
      return undefined
    }

    return Array.from(list.querySelectorAll<HTMLElement>('[role="tab"][data-selector-value]')).find(
      (tab) => tab.dataset.selectorValue === value,
    )
  }, [])

  const getItemBounds = useCallback(
    (value: string): TSelectorBounds | null => {
      const list = listRef.current
      const tab = getItemElement(value)
      if (!list || !tab) {
        return null
      }

      const listRect = list.getBoundingClientRect()
      const scale = readScale(list)
      const tabRect = tab.getBoundingClientRect()
      return {
        left: (tabRect.left - listRect.left) / scale - list.clientLeft + list.scrollLeft,
        width: tabRect.width / scale,
        top: (tabRect.top - listRect.top) / scale - list.clientTop,
        height: tabRect.height / scale,
      }
    },
    [getItemElement],
  )

  const selectTab = useCallback(
    (value: string) => {
      getItemElement(value)?.focus()
    },
    [getItemElement],
  )

  const measureIndicator = useCallback(() => {
    const list = listRef.current
    const activeTab = list?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')

    if (!list || !activeTab) {
      setIndicatorBounds(null)
      return
    }

    const listRect = list.getBoundingClientRect()
    const tabRect = activeTab.getBoundingClientRect()
    const scale = readScale(list)
    const vertical = list.closest('.frontier-tabs')?.getAttribute('data-orientation') === 'vertical'
    setIsVertical(vertical)
    setIndicatorBounds({
      left: (tabRect.left - listRect.left) / scale - list.clientLeft + list.scrollLeft,
      width: tabRect.width / scale,
      top: (tabRect.top - listRect.top) / scale - list.clientTop,
      height: tabRect.height / scale,
    })
  }, [])

  const panelContext = useContext(tabsPanelContext)
  const selectedValue = panelContext?.value ?? undefined

  const drag = useSelectorDrag({
    containerRef: listRef,
    disabled: false,
    indicatorBounds,
    getItems,
    getItemElement,
    getItemBounds,
    onBoundsChange: setIndicatorBounds,
    onSelect: selectTab,
    measureIndicator,
    selectedValue,
    orientation: verticalState ? 'vertical' : 'horizontal',
  })

  const setListRef = useCallback(
    (element: HTMLDivElement | null) => {
      listRef.current = element
      if (typeof ref === 'function') {
        ref(element)
      } else if (ref) {
        ref.current = element
      }
    },
    [ref],
  )

  // A selected tab that is cut off by the edge of the list is scrolled into it.
  useLayoutEffect(() => {
    const list = listRef.current
    const tab = list?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    if (!list || !tab) {
      return
    }

    const listRect = list.getBoundingClientRect()
    const tabRect = tab.getBoundingClientRect()
    const past =
      Math.min(0, tabRect.left - listRect.left) || Math.max(0, tabRect.right - listRect.right)
    if (past !== 0) {
      list.scrollLeft += past
    }
  }, [selectedValue])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) {
      return undefined
    }

    measureIndicator()
    const mutationObserver = new MutationObserver(measureIndicator)
    mutationObserver.observe(list, {
      attributes: true,
      subtree: true,
      attributeFilter: ['aria-selected'],
    })

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measureIndicator)
    resizeObserver?.observe(list)
    for (const tab of list.querySelectorAll<HTMLElement>('[role="tab"]')) {
      resizeObserver?.observe(tab)
    }

    window.addEventListener('resize', measureIndicator)

    return () => {
      mutationObserver.disconnect()
      resizeObserver?.disconnect()
      window.removeEventListener('resize', measureIndicator)
    }
  }, [children, measureIndicator])

  return (
    <BaseTabs.List
      {...props}
      ref={setListRef}
      activateOnFocus
      className={['frontier-tabs__list', className].filter(Boolean).join(' ')}
      data-dragging={drag.dragging || undefined}
      onPointerDownCapture={() => {
        setEngaged(true)
      }}
      onKeyDownCapture={() => {
        setEngaged(true)
      }}
      onPointerDown={(event: ReactPointerEvent<HTMLDivElement>) => {
        onPointerDown?.(event)
        drag.onPointerDown(event)
      }}
      onPointerMove={(event: ReactPointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event)
        drag.onPointerMove(event)
      }}
      onPointerUp={(event: ReactPointerEvent<HTMLDivElement>) => {
        onPointerUp?.(event)
        drag.onPointerUp(event)
      }}
      onPointerCancel={(event: ReactPointerEvent<HTMLDivElement>) => {
        onPointerCancel?.(event)
        drag.onPointerCancel(event)
      }}
      onClickCapture={(event: ReactMouseEvent<HTMLDivElement>) => {
        onClickCapture?.(event)
        drag.onClickCapture(event)
      }}
    >
      {children}
      {indicatorBounds && (
        <motion.span
          // A hidden one measures nothing. A new element once shown appears in place, instead of
          // travelling there from the start.
          key={indicatorBounds.width > 0 ? 'placed' : 'unplaced'}
          className="frontier-tabs__indicator"
          data-orientation={verticalState ? 'vertical' : 'horizontal'}
          aria-hidden="true"
          initial={false}
          // Only a drag moves it at once. While it springs, the cap would pull it back from here.
          style={holdInside(
            verticalState || !drag.dragging ? 0 : (listRef.current?.scrollWidth ?? 0),
            indicatorBounds.left,
          )}
          animate={
            verticalState
              ? {
                  top: indicatorBounds.top ?? 0,
                  height: indicatorBounds.height ?? 0,
                }
              : {
                  left: indicatorBounds.left,
                  width: indicatorBounds.width,
                }
          }
          transition={resolveIndicatorTransition(!engaged || Boolean(reduceMotion), drag.dragging)}
        />
      )}
    </BaseTabs.List>
  )
})
