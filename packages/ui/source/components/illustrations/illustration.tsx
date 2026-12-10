import {
  type ElementType,
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react'

import { GuideFrame } from '../content/guide-frame/guide-frame.js'
import { classNames } from '../internal/helpers/class-names.js'
import { Paragraph } from '../text/paragraph/index.js'

import type {
  IllustrationActionsProps,
  IllustrationDescriptionProps,
  IllustrationMediaProps,
  IllustrationProps,
  IllustrationTitleProps,
} from './types.js'

import './illustrations.css'

const IllustrationRoot = forwardRef<HTMLDivElement, IllustrationProps>(function Illustration(
  { className, ...props },
  ref,
) {
  return <div {...props} ref={ref} className={classNames('m4x-illustration', className)} />
})

const Media = forwardRef<HTMLDivElement, IllustrationMediaProps>(function IllustrationMedia(
  { children, ...props },
  ref,
) {
  return (
    <GuideFrame animate="draw" markers="cross" {...props} ref={ref}>
      <div className="m4x-illustration__sheet">{children}</div>
    </GuideFrame>
  )
})

const Title = forwardRef<HTMLHeadingElement, IllustrationTitleProps>(function IllustrationTitle(
  { as = 'h3', className, ...props },
  ref,
) {
  const Heading = as as ElementType

  return (
    <Heading {...props} ref={ref} className={classNames('m4x-illustration__title', className)} />
  )
})

const Description = forwardRef<HTMLParagraphElement, IllustrationDescriptionProps>(
  function IllustrationDescription({ className, ...props }, ref) {
    return (
      <Paragraph
        {...props}
        ref={ref}
        className={classNames('m4x-illustration__description', className)}
      />
    )
  },
)

const Actions = forwardRef<HTMLDivElement, IllustrationActionsProps>(function IllustrationActions(
  { className, ...props },
  ref,
) {
  return <div {...props} ref={ref} className={classNames('m4x-illustration__actions', className)} />
})

export interface IllustrationComponent extends ForwardRefExoticComponent<
  IllustrationProps & RefAttributes<HTMLDivElement>
> {
  /** The guide frame that holds the drawing: any of the drawings, your own, or an image. */
  Media: typeof Media
  /** What the drawing stands for. An `h3` unless `as` says otherwise. */
  Title: typeof Title
  /** What the person can expect, or do. */
  Description: typeof Description
  /** What they can do about it. */
  Actions: typeof Actions
}

/**
 * A drawing in a guide frame with the words that explain it, for what is being built, not yet
 * available, or not there. Compose it with `Illustration.Media`, `Title`, `Description`, and
 * `Actions`.
 */
export const Illustration: IllustrationComponent = Object.assign(IllustrationRoot, {
  Media,
  Title,
  Description,
  Actions,
})
