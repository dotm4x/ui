import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './item.css'

/** Look of an item: on the page, in a border, or on a tinted surface. */
export type ItemVariant = 'plain' | 'outline' | 'muted'

export type ItemRootProps = HTMLAttributes<HTMLElement> & {
  /**
   * Defaults to `plain`.
   * @default `'plain'`
   */
  variant?: ItemVariant | undefined
  /**
   * Defaults to `medium`.
   * @default `'medium'`
   */
  size?: 'small' | 'medium' | undefined
  /** Element to render instead of a `div`, such as a link that makes the whole item go somewhere. */
  render?: ReactElement | undefined
}

export type ItemGroupProps = HTMLAttributes<HTMLDivElement>

export type ItemPartProps = HTMLAttributes<HTMLDivElement>

const Root = forwardRef<HTMLElement, ItemRootProps>(function ItemRoot(
  { className, render, size = 'medium', variant = 'plain', ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'frontier-item',
        `frontier-item--${variant}`,
        `frontier-item--${size}`,
        className,
      ),
    },
  })
})

function part(name: string) {
  return forwardRef<HTMLDivElement, ItemPartProps>(function ItemPart({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classNames(name, className)} />
  })
}

const Group = part('frontier-item-group')
const Media = part('frontier-item__media')
const Content = part('frontier-item__content')
const Title = part('frontier-item__title')
const Description = part('frontier-item__description')
const Actions = part('frontier-item__actions')

type ItemRootComponent = typeof Root

export interface ItemComponent extends ItemRootComponent {
  /** A list of items, separated by lines. */
  Group: typeof Group
  /** An icon, an avatar, or a picture at the start. */
  Media: typeof Media
  /** The title and description, which take the room that is left. */
  Content: typeof Content
  /** Name of the item, on one line. */
  Title: typeof Title
  /** Detail under the title. */
  Description: typeof Description
  /** Controls or a badge at the end. */
  Actions: typeof Actions
}

/** A row with media, a title, a description, and actions, for lists of people, files, or settings. */
export const Item: ItemComponent = Object.assign(Root, {
  Group,
  Media,
  Content,
  Title,
  Description,
  Actions,
})
