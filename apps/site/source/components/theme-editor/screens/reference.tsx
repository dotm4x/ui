import { Badge, Callout, Info } from '@rayscale/frontier'
import type { ReactElement } from 'react'

const contents = ['Introduction', 'Installation', 'Theming', 'Tokens', 'Dark mode']

export function Typography(): ReactElement {
  return (
    <div className="screen screen-docs">
      <article>
        <Badge variant="secondary">Guide</Badge>
        <h1>Theming</h1>
        <p className="screen-lead">
          Change colors, type, and corners with variables. The components stay the same.
        </p>
        <h2>How it works</h2>
        <p>
          Every component reads from <a href="#tokens">design tokens</a>. Override one, and
          everything that uses it follows, in <strong>light</strong> and in <em>dark</em>.
        </p>
        <pre>
          <code>{`[data-theme='mine'] {\n  --frontier-color-primary: #2563eb;\n}`}</code>
        </pre>
        <Callout>
          <Callout.Icon>
            <Info />
          </Callout.Icon>
          <Callout.Content>Import the theme after the styles of the package.</Callout.Content>
        </Callout>
        <h3>What you can change</h3>
        <ul>
          <li>Colors for each role, in both modes</li>
          <li>Font families, sizes, and weights</li>
          <li>Radii, spacing, shadows, and motion</li>
        </ul>
        <blockquote>A theme should feel like a decision, not a coat of paint.</blockquote>
      </article>
      <nav aria-label="On this page" className="screen-side">
        <strong>On this page</strong>
        {contents.map((item, index) => (
          <span key={item} data-active={index === 2}>
            {item}
          </span>
        ))}
      </nav>
    </div>
  )
}

const groups = [
  [
    'Brand',
    [
      ['primary', 'on-primary'],
      ['secondary', 'on-secondary'],
    ],
  ],
  [
    'Surfaces',
    [
      ['surface', 'text'],
      ['surface-sunken', 'text'],
      ['surface-hover', 'text-muted'],
    ],
  ],
  [
    'Status',
    [
      ['danger-subtle', 'danger'],
      ['success-subtle', 'success'],
      ['warning-subtle', 'warning'],
      ['info-subtle', 'info'],
    ],
  ],
] as const

export function Colors(): ReactElement {
  return (
    <div className="screen screen-stack">
      {groups.map(([title, roles]) => (
        <section key={title} className="screen-stack">
          <h2>{title}</h2>
          <ul className="screen-palette">
            {roles.map(([back, front]) => (
              <li key={back}>
                <div
                  style={{
                    background: `var(--frontier-color-${back})`,
                    color: `var(--frontier-color-${front})`,
                  }}
                >
                  Aa
                </div>
                <strong>{back}</strong>
                <small className="screen-muted">with {front}</small>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="screen-stack">
        <h2>Charts</h2>
        <div className="screen-ramp">
          {['primary', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6'].map((name) => (
            <span key={name} style={{ background: `var(--frontier-color-${name})` }}>
              <small>{name}</small>
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
