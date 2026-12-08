import { Toast as BaseToast } from '@base-ui/react/toast'
import type { ReactElement } from 'react'

import { Bell, Check, CircleX, Info, TriangleAlert, X } from '../../../../icons/index.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { messages } from '../messages.js'
import type { ToastData } from '../types.js'

// Each icon plays as its notification arrives.
function VariantIcon(props: { variant: string }): ReactElement {
  switch (props.variant) {
    case 'success':
      return <Check animate />
    case 'danger':
      return <CircleX animate />
    case 'warning':
      return <TriangleAlert animate />
    case 'info':
      return <Info animate />
    default:
      return <Bell animate />
  }
}

export function ToastList(): ReactElement[] {
  const text = useMessages(messages)

  const { toasts } = BaseToast.useToastManager<ToastData>()

  return toasts.map((notification) => {
    const data = notification.data
    const variant = data?.variant ?? 'default'
    const icon = data?.icon === null ? null : (data?.icon ?? <VariantIcon variant={variant} />)
    const className = ['m4x-toast', `m4x-toast--${variant}`, data?.className]
      .filter(Boolean)
      .join(' ')

    return (
      <BaseToast.Root key={notification.id} toast={notification} className={className}>
        <BaseToast.Content className="m4x-toast__content">
          {data?.render ? (
            <div className="m4x-toast__custom">
              {data.render(notification.id)}
              <BaseToast.Close className="m4x-toast__close" aria-label={text.dismiss}>
                <X aria-hidden="true" />
              </BaseToast.Close>
            </div>
          ) : (
            <>
              {icon && (
                <span className="m4x-toast__icon" aria-hidden="true">
                  {icon}
                </span>
              )}
              <div className="m4x-toast__body">
                {notification.title && (
                  <BaseToast.Title className="m4x-toast__title">
                    {notification.title}
                  </BaseToast.Title>
                )}
                {notification.description && (
                  <BaseToast.Description className="m4x-toast__description">
                    {notification.description}
                  </BaseToast.Description>
                )}
                {data?.action && (
                  <BaseToast.Action className="m4x-toast__action">
                    {data.action.label}
                  </BaseToast.Action>
                )}
              </div>
              <BaseToast.Close className="m4x-toast__close" aria-label={text.dismiss}>
                <X aria-hidden="true" />
              </BaseToast.Close>
            </>
          )}
        </BaseToast.Content>
      </BaseToast.Root>
    )
  })
}
