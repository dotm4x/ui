import { Badge, Callout, Heading, Info, Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

const contents = ['Introduction', 'Installation', 'Theming', 'Tokens', 'Dark mode']

export function Typography(): ReactElement {
  return (
    <div className="screen screen-docs">
      <article>
        <Badge variant="secondary">Guide</Badge>
        <Heading level={1}>Theming</Heading>
        <Paragraph className="screen-lead">
          Change colors, type, and corners with variables. The components stay the same.
        </Paragraph>
        <Heading>How it works</Heading>
        <Paragraph>
          Every component reads from <a href="#tokens">design tokens</a>. Override one, and
          everything that uses it follows, in <strong>light</strong> and in <em>dark</em>.
        </Paragraph>
        <pre>
          <code>{`[data-theme='custom'] {\n  --m4x-color-primary: #2563eb;\n}`}</code>
        </pre>
        <Callout>
          <Callout.Icon>
            <Info />
          </Callout.Icon>
          <Callout.Content>Import the theme after the styles of the package.</Callout.Content>
        </Callout>
        <Heading level={3}>What you can change</Heading>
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
          <Heading>{title}</Heading>
          <ul className="screen-palette">
            {roles.map(([back, front]) => (
              <li key={back}>
                <div
                  style={{
                    background: `var(--m4x-color-${back})`,
                    color: `var(--m4x-color-${front})`,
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
        <Heading>Charts</Heading>
        <div className="screen-ramp">
          {['primary', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6'].map((name) => (
            <span key={name} style={{ background: `var(--m4x-color-${name})` }}>
              <small>{name}</small>
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
