'use client'

import { Bell, CopyButton } from '@rayscale/frontier'
import type { CSSProperties, ReactElement } from 'react'

import type { TToken } from './tokens.js'

export type TTokenKind =
  | 'blur'
  | 'border'
  | 'color'
  | 'focus'
  | 'layer'
  | 'motion'
  | 'radius'
  | 'role'
  | 'shadow'
  | 'size'
  | 'space'
  | 'type'

function focusStyle(name: string, use: string): CSSProperties {
  if (name.includes('offset')) {
    return { outlineOffset: use }
  }

  return name.includes('width') ? { outlineWidth: use } : { outlineColor: use }
}

/** How a variable looks, drawn with the variable itself, so a theme changes the picture too. */
function Preview({ kind, name }: { kind: TTokenKind; name: string }): ReactElement | null {
  const use = `var(${name})`
  const box = (style: CSSProperties) => <span className="token__box" style={style} />

  if (kind === 'role') {
    return (
      <span className="token__modes">
        <span data-mode="light">{box({ background: use })}</span>
        <span data-mode="dark">{box({ background: use })}</span>
      </span>
    )
  }

  if (kind === 'color') {
    return box({ background: use })
  }

  if (kind === 'radius') {
    return box({ borderRadius: use, border: '2px solid var(--frontier-color-text)' })
  }

  if (kind === 'shadow') {
    return box({ boxShadow: use })
  }

  if (kind === 'space') {
    return <span className="token__bar" style={{ inlineSize: use }} />
  }

  if (kind === 'size') {
    // An icon size draws an icon; a height draws something that tall.
    return name.includes('icon') ? (
      <Bell style={{ inlineSize: use, blockSize: use }} />
    ) : (
      <span className="token__control" style={{ blockSize: use }} />
    )
  }

  if (kind === 'border') {
    return <span className="token__line" style={{ borderBlockStartWidth: use }} />
  }

  if (kind === 'focus') {
    return <span className="token__focus" style={focusStyle(name, use)} />
  }

  if (kind === 'layer') {
    return (
      <span className="token__layers">
        <span />
        <span style={{ zIndex: use }} />
      </span>
    )
  }

  if (kind === 'blur') {
    return (
      <span className="token__blur">
        Aa
        <span style={{ backdropFilter: `blur(${use})` }} />
      </span>
    )
  }

  if (kind === 'motion') {
    // The dot crosses while the row is pointed at, with that duration or that easing.
    const timing = name.includes('easing')
      ? { transitionTimingFunction: use, transitionDuration: '600ms' }
      : { transitionDuration: use }

    return (
      <span className="token__track">
        <span className="token__dot" style={timing} />
      </span>
    )
  }

  const property = (['family', 'size', 'weight'] as const).find((part) =>
    name.includes(`font-${part}`),
  )

  return property ? (
    <span
      className="token__type"
      style={{ [`font${property.charAt(0).toUpperCase()}${property.slice(1)}`]: use }}
    >
      Aa
    </span>
  ) : null
}

export function TokenList({
  kind,
  tokens,
}: {
  kind: TTokenKind
  tokens: readonly TToken[]
}): ReactElement {
  return (
    <ul className="token-list">
      {tokens.map(({ name, value }) => (
        <li key={name} className="token">
          <span aria-hidden="true" className="token__preview">
            <Preview kind={kind} name={name} />
          </span>
          <span className="token__text">
            <code>{name}</code>
            <span className="token__value">{value}</span>
          </span>
          <CopyButton label={`Copy ${name}`} showLabel={false} value={`var(${name})`} />
        </li>
      ))}
    </ul>
  )
}
