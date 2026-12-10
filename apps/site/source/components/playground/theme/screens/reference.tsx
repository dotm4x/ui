import { Badge, Callout, Grid, Heading, Info, Inline, Paragraph, Stack } from '@dotm4x/ui'
import type { ReactElement } from 'react'

const contents = ['Introduction', 'Installation', 'Theming', 'Tokens', 'Dark mode']

export function Typography(): ReactElement {
  return (
    <Inline className="screen screen-docs" gap={6} wrap={false} align="stretch">
      <Stack align="start" render={<article />}>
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
        <Heading level={3}>What can change</Heading>
        <ul>
          <li>Colors for each role, in both modes</li>
          <li>Font families, sizes, and weights</li>
          <li>Radii, spacing, shadows, and motion</li>
        </ul>
        <blockquote>A theme should feel like a decision, not a coat of paint.</blockquote>
      </Stack>
      <Stack
        className="screen-side"
        gap={1}
        justify="start"
        render={<nav aria-label="On this page" />}
      >
        <strong>On this page</strong>
        {contents.map((item, index) => (
          <span key={item} data-active={index === 2}>
            {item}
          </span>
        ))}
      </Stack>
    </Inline>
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
    <Stack className="screen screen-stack" gap={3} justify="start">
      {groups.map(([title, roles]) => (
        <Stack key={title} className="screen-stack" gap={3} justify="start" render={<section />}>
          <Heading>{title}</Heading>
          <Grid className="screen-palette" minItemWidth="10rem" gap={3} render={<ul />}>
            {roles.map(([back, front]) => (
              <Stack key={back} gap={1} render={<li />}>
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
              </Stack>
            ))}
          </Grid>
        </Stack>
      ))}
      <Stack className="screen-stack" gap={3} justify="start" render={<section />}>
        <Heading>Charts</Heading>
        <div className="screen-ramp">
          {['primary', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6'].map((name) => (
            <span key={name} style={{ background: `var(--m4x-color-${name})` }}>
              <small>{name}</small>
            </span>
          ))}
        </div>
      </Stack>
    </Stack>
  )
}
