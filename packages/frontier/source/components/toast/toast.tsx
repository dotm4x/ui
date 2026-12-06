import { Toast as BaseToast } from '@base-ui/react/toast'
import type { ToastManager } from '@base-ui/react/toast'
import type { ReactElement } from 'react'

import { useMessages } from '../../internal/i18n/messages.js'

import { makeToastApi } from './helpers/controller.js'
import { messages } from './messages.js'
import { ToastList } from './parts/list.js'
import { toastControllerBrand } from './types.js'
import type { ToastController, ToastData, ToastProviderProps } from './types.js'

import './toast.css'

export type {
  ToastAction,
  ToastApi,
  ToastController,
  ToastInput,
  ToastOptions,
  ToastPosition,
  ToastPromiseMessage,
  ToastPromiseMessages,
  ToastProviderProps,
  ToastVariant,
} from './types.js'

const managers = new WeakMap<ToastController, ToastManager<ToastData>>()

export function createToastController(): ToastController {
  const manager = BaseToast.createToastManager<ToastData>()
  const controller = {
    toast: makeToastApi(manager),
    [toastControllerBrand]: true as const,
  }
  managers.set(controller, manager)
  return controller
}

const defaultController = createToastController()
export const toast = defaultController.toast

export function ToastProvider({
  children,
  position = 'bottom-right',
  defaultDuration = 5000,
  maxToasts = 5,
  controller = defaultController,
}: ToastProviderProps): ReactElement {
  const manager = managers.get(controller)
  if (!manager) {
    throw new Error('ToastProvider controller must be created with createToastController().')
  }

  const text = useMessages(messages)

  return (
    <BaseToast.Provider toastManager={manager} timeout={defaultDuration} limit={maxToasts}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport
          className={`frontier-toast__viewport frontier-toast__viewport--${position}`}
          aria-label={[
            text.notifications,
            ...position
              .split('-')
              .map((part) => text[part as 'bottom' | 'center' | 'left' | 'right' | 'top']),
          ].join(' ')}
        >
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}
