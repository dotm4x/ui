import type { HTMLAttributes, ReactNode } from 'react'

/** Visual presentation of the empty state container. */
export type EmptyVariant = 'default' | 'outline' | 'surface'

/** Density of the empty state container. */
export type EmptySize = 'small' | 'medium' | 'large'

/** Media presentation. `icon` wraps an icon in a restrained container. */
export type EmptyMediaVariant = 'default' | 'icon'

export type EmptyRootProps = HTMLAttributes<HTMLDivElement> & {
  /** Content of the empty state, usually a header and content region. */
  children?: ReactNode | undefined
  /**
   * Visual presentation. Defaults to `default`, which is borderless.
   * @default `'default'`
   */
  variant?: EmptyVariant | undefined
  /**
   * Density of the layout. Defaults to `default`.
   * @default `'medium'`
   */
  size?: EmptySize | undefined
}

export type EmptyHeaderProps = HTMLAttributes<HTMLDivElement> & {
  /** Media, title, and description. */
  children?: ReactNode | undefined
}

export type EmptyMediaProps = HTMLAttributes<HTMLDivElement> & {
  /** Icon or custom visual content, such as an illustration or avatar. */
  children?: ReactNode | undefined
  /**
   * Use `icon` for an icon inside a restrained container.
   * @default `'default'`
   */
  variant?: EmptyMediaVariant | undefined
}

export type EmptyTitleProps = HTMLAttributes<HTMLElement> & {
  /** Title text. */
  children?: ReactNode | undefined
  /**
   * Heading element to render. Defaults to `h3`.
   * @default `'h3'`
   */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | undefined
}

export type EmptyDescriptionProps = HTMLAttributes<HTMLElement> & {
  /** Description content. Inline links are supported. */
  children?: ReactNode | undefined
  /**
   * Element to render. Defaults to `p`. Use `div` for block content.
   * @default `'p'`
   */
  as?: 'p' | 'div' | undefined
}

export type EmptyContentProps = HTMLAttributes<HTMLDivElement> & {
  /** Actions or supplementary content. */
  children?: ReactNode | undefined
}
