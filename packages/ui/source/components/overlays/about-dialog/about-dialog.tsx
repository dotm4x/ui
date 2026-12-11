import { forwardRef, type MouseEvent, type ReactElement, type ReactNode } from 'react'

import { CopyButton } from '../../actions/copy-button/index.js'
import { Item } from '../../content/item/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Split } from '../../layout/split/index.js'
import { Paragraph } from '../../text/paragraph/index.js'
import { Dialog } from '../dialog/index.js'

import { messages } from './messages.js'
import type { AboutDialogContentProps, AboutDialogProps } from './types.js'

import './about-dialog.css'

export type * from './types.js'

interface LinkRowProps {
  href: string
  label: ReactNode
  onOpenLink: ((href: string) => void) | undefined
}

function LinkRow({ href, label, onOpenLink }: LinkRowProps): ReactElement {
  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    if (onOpenLink) {
      event.preventDefault()
      onOpenLink(href)
    }
  }

  return (
    <Item render={<a href={href} onClick={handleClick} rel="noreferrer" target="_blank" />}>
      <Item.Content>
        <Item.Title>{label}</Item.Title>
      </Item.Content>
      <Item.Actions>
        <Item.Indicator type="external" />
      </Item.Actions>
    </Item>
  )
}

function PageRow({ label, to }: { label: string; to: string }): ReactElement {
  return (
    <Dialog.PageTrigger to={to}>
      <Item render={<button type="button" />}>
        <Item.Content>
          <Item.Title>{label}</Item.Title>
        </Item.Content>
        <Item.Actions>
          <Item.Indicator />
        </Item.Actions>
      </Item>
    </Dialog.PageTrigger>
  )
}

const Content = forwardRef<HTMLDivElement, AboutDialogContentProps>(function AboutDialogContent(
  {
    className,
    copyright,
    credits,
    debugInfo,
    description,
    developer,
    icon,
    issueUrl,
    license,
    links,
    name,
    onOpenLink,
    releaseNotes,
    size = 'large',
    supportUrl,
    version,
    website,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const hasCredits = Boolean(credits?.length)
  const hasLegal = Boolean(copyright) || Boolean(license)
  const support = [
    ...(supportUrl ? [{ label: text.support, href: supportUrl }] : []),
    ...(issueUrl ? [{ label: text.issue, href: issueUrl }] : []),
    ...(links ?? []),
  ]

  return (
    <Dialog.Content
      {...props}
      className={classNames('m4x-about-dialog', className)}
      ref={ref}
      size={size}
    >
      <Dialog.Pages>
        {/* Beside each other when there is room: who it is, then what can be done. */}
        <Dialog.Page className="m4x-about-dialog__home" id="about">
          <Split className="m4x-about-dialog__split" sideWidth="18rem">
            <Dialog.Header className="m4x-about-dialog__header">
              {icon && (
                <div aria-hidden="true" className="m4x-about-dialog__icon">
                  {icon}
                </div>
              )}
              <Dialog.Title>{name}</Dialog.Title>
              {developer && <Dialog.Description>{developer}</Dialog.Description>}
              {version && (
                <CopyButton
                  className="m4x-about-dialog__version"
                  // The version itself is the label, so the button needs no copy icon beside it.
                  icon={<></>}
                  label={version}
                  title={text.copyVersion}
                  value={version}
                  variant="secondary"
                />
              )}
            </Dialog.Header>
            <Item.Set className="m4x-about-dialog__rows">
              {(Boolean(releaseNotes) || Boolean(description)) && (
                <Item.Group variant="boxed">
                  {releaseNotes && <PageRow label={text.whatsNew} to="news" />}
                  {description && <PageRow label={text.details} to="details" />}
                </Item.Group>
              )}
              {website && (
                <Item.Group variant="boxed">
                  <LinkRow href={website} label={text.website} onOpenLink={onOpenLink} />
                </Item.Group>
              )}
              {support.length > 0 && (
                <Item.Group variant="boxed">
                  {support.map((link) => (
                    <LinkRow key={link.href} {...link} onOpenLink={onOpenLink} />
                  ))}
                </Item.Group>
              )}
              {(hasCredits || hasLegal) && (
                <Item.Group variant="boxed">
                  {hasCredits && <PageRow label={text.credits} to="credits" />}
                  {hasLegal && <PageRow label={text.legal} to="legal" />}
                </Item.Group>
              )}
              {debugInfo && (
                <Item.Group variant="boxed">
                  <PageRow label={text.troubleshooting} to="troubleshooting" />
                </Item.Group>
              )}
            </Item.Set>
          </Split>
        </Dialog.Page>
        {releaseNotes && (
          <Dialog.Page id="news" title={text.whatsNew}>
            {releaseNotes}
          </Dialog.Page>
        )}
        {description && (
          <Dialog.Page id="details" title={text.details}>
            {description}
          </Dialog.Page>
        )}
        {hasCredits && (
          <Dialog.Page id="credits" title={text.credits}>
            <Item.Set>
              {credits?.map((credit) => (
                <Item.Group key={credit.title} title={credit.title} variant="boxed">
                  {credit.people.map((person) => {
                    const { name: who, href } =
                      typeof person === 'string' ? { name: person, href: undefined } : person

                    return href ? (
                      <LinkRow key={who} href={href} label={who} onOpenLink={onOpenLink} />
                    ) : (
                      <Item key={who}>
                        <Item.Content>
                          <Item.Title>{who}</Item.Title>
                        </Item.Content>
                      </Item>
                    )
                  })}
                </Item.Group>
              ))}
            </Item.Set>
          </Dialog.Page>
        )}
        {hasLegal && (
          <Dialog.Page id="legal" title={text.legal}>
            {copyright && <Paragraph size="small">{copyright}</Paragraph>}
            {license && <div className="m4x-about-dialog__license">{license}</div>}
          </Dialog.Page>
        )}
        {debugInfo && (
          <Dialog.Page id="troubleshooting" title={text.troubleshooting}>
            <pre className="m4x-about-dialog__debug" tabIndex={0}>
              {debugInfo}
            </pre>
            <CopyButton label={text.copyInfo} size="medium" value={debugInfo} variant="secondary" />
          </Dialog.Page>
        )}
      </Dialog.Pages>
    </Dialog.Content>
  )
})

// A root of its own, so its parts do not hang from `Dialog` itself.
function Root(props: AboutDialogProps): ReactElement {
  return <Dialog {...props} />
}

export interface AboutDialogComponent {
  (props: AboutDialogProps): ReactElement
  /** Opens the dialog, as `Dialog.Trigger`. */
  Trigger: typeof Dialog.Trigger
  /** The window, built from what it is told about the application. */
  Content: typeof Content
}

/**
 * The "About" window of an application: its name and version, its links, credits, license, and what
 * a bug report needs. Compose `AboutDialog.Trigger` and `AboutDialog.Content` inside the root.
 */
export const AboutDialog: AboutDialogComponent = Object.assign(Root, {
  Trigger: Dialog.Trigger,
  Content,
})
