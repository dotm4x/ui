import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties, ReactElement } from 'react'

const meta = {
  title: 'Foundations/Styles',
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta

type StoryCase = StoryObj<typeof meta>

interface Swatch {
  label: string
  token: string
  text?: string
}

const surfaces: Swatch[] = [
  { label: 'Background', token: '--m4x-color-background' },
  { label: 'Surface', token: '--m4x-color-surface' },
  { label: 'Raised', token: '--m4x-color-surface-raised' },
  { label: 'Floating', token: '--m4x-color-surface-floating' },
  { label: 'Sunken', token: '--m4x-color-surface-sunken' },
  { label: 'Hover', token: '--m4x-color-surface-hover' },
  { label: 'Active', token: '--m4x-color-surface-active' },
  { label: 'Highlight', token: '--m4x-color-surface-highlight' },
]

const fills: Swatch[] = [
  {
    label: 'Primary',
    token: '--m4x-color-primary',
    text: '--m4x-color-on-primary',
  },
  {
    label: 'Primary hover',
    token: '--m4x-color-primary-hover',
    text: '--m4x-color-on-primary',
  },
  {
    label: 'Primary active',
    token: '--m4x-color-primary-active',
    text: '--m4x-color-on-primary',
  },
  {
    label: 'Secondary',
    token: '--m4x-color-secondary',
    text: '--m4x-color-on-secondary',
  },
  {
    label: 'Secondary hover',
    token: '--m4x-color-secondary-hover',
    text: '--m4x-color-on-secondary',
  },
  {
    label: 'Secondary active',
    token: '--m4x-color-secondary-active',
    text: '--m4x-color-on-secondary',
  },
  {
    label: 'Disabled',
    token: '--m4x-color-disabled',
    text: '--m4x-color-on-disabled',
  },
]

const tones: Swatch[] = [
  { label: 'Danger', token: '--m4x-color-danger-subtle', text: '--m4x-color-danger' },
  { label: 'Success', token: '--m4x-color-success-subtle', text: '--m4x-color-success' },
  { label: 'Warning', token: '--m4x-color-warning-subtle', text: '--m4x-color-warning' },
  { label: 'Information', token: '--m4x-color-info-subtle', text: '--m4x-color-info' },
]

const textRoles: Swatch[] = [
  { label: 'Text', token: '--m4x-color-text' },
  { label: 'Text muted', token: '--m4x-color-text-muted' },
  { label: 'Text subtle', token: '--m4x-color-text-subtle' },
  { label: 'Text disabled', token: '--m4x-color-text-disabled' },
]

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const weights = ['regular', 'medium', 'semibold', 'bold'] as const
const spacingSteps = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16'] as const
const radii = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const
const shadows = ['sm', 'md', 'lg'] as const
const blurs = ['none', 'subtle', 'medium', 'strong', 'intense'] as const
const controls = ['small', 'medium', 'large'] as const
const durations = ['fast', 'base', 'medium', 'slow', 'enter', 'exit', 'minimum', 'delay'] as const
const easings = ['standard', 'spring', 'emphasized-decelerate', 'emphasized-accelerate'] as const

const mainStyle: CSSProperties = {
  boxSizing: 'border-box',
  display: 'grid',
  gap: 'var(--m4x-spacing-10)',
  width: 'min(72rem, 100%)',
  maxHeight: 'calc(100vh - var(--m4x-spacing-16))',
  padding: 'var(--m4x-spacing-8)',
  overflow: 'auto',
  background: 'var(--m4x-color-background)',
  color: 'var(--m4x-color-text)',
  fontFamily: 'var(--m4x-font-family)',
}

const gridStyle: CSSProperties = {
  display: 'grid',
  gap: 'var(--m4x-spacing-3)',
  gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))',
}

const tokenStyle: CSSProperties = {
  color: 'var(--m4x-color-text-muted)',
  fontFamily: 'var(--m4x-font-family-mono)',
  fontSize: 'var(--m4x-font-size-xs)',
}

function Section(props: { title: string; children: ReactElement | ReactElement[] }): ReactElement {
  return (
    <section style={{ display: 'grid', gap: 'var(--m4x-spacing-4)' }}>
      <h2
        style={{
          margin: 0,
          fontSize: 'var(--m4x-font-size-lg)',
          fontWeight: 'var(--m4x-font-weight-semibold)',
        }}
      >
        {props.title}
      </h2>
      {props.children}
    </section>
  )
}

function Swatches(props: { items: Swatch[] }): ReactElement {
  return (
    <div style={gridStyle}>
      {props.items.map((item) => (
        <div key={item.token} style={{ display: 'grid', gap: 'var(--m4x-spacing-2)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 'var(--m4x-spacing-16)',
              border: 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)',
              borderRadius: 'var(--m4x-radius-md)',
              background: `var(${item.token})`,
              color: item.text ? `var(${item.text})` : 'var(--m4x-color-text)',
            }}
          >
            {item.label}
          </div>
          <span style={tokenStyle}>{item.token}</span>
        </div>
      ))}
    </div>
  )
}

function Labeled(props: { token: string; children: ReactElement }): ReactElement {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)', justifyItems: 'start' }}>
      {props.children}
      <span style={tokenStyle}>{props.token}</span>
    </div>
  )
}

export const Tokens: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Shows the color, typeface, spacing, shape, depth, control, and motion tokens in the active mode.',
      },
    },
  },
  render: () => (
    <main style={mainStyle}>
      <Section title="Surfaces">
        <Swatches items={surfaces} />
      </Section>
      <Section title="Fills">
        <Swatches items={fills} />
      </Section>
      <Section title="Tones">
        <Swatches items={tones} />
      </Section>
      <Section title="Text">
        <div style={gridStyle}>
          {textRoles.map((role) => (
            <Labeled key={role.token} token={role.token}>
              <span style={{ color: `var(${role.token})` }}>{role.label}</span>
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Typeface">
        <div style={{ display: 'grid', gap: 'var(--m4x-spacing-3)' }}>
          {sizes.map((size) => (
            <Labeled key={size} token={`--m4x-font-size-${size}`}>
              <span style={{ fontSize: `var(--m4x-font-size-${size})` }}>The quick brown fox</span>
            </Labeled>
          ))}
          {weights.map((weight) => (
            <Labeled key={weight} token={`--m4x-font-weight-${weight}`}>
              <span style={{ fontWeight: `var(--m4x-font-weight-${weight})` }}>
                The quick brown fox
              </span>
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Spacing">
        <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)' }}>
          {spacingSteps.map((step) => (
            <Labeled key={step} token={`--m4x-spacing-${step}`}>
              <div
                style={{
                  width: `var(--m4x-spacing-${step})`,
                  height: 'var(--m4x-spacing-3)',
                  background: 'var(--m4x-color-primary)',
                }}
              />
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Radius">
        <div style={gridStyle}>
          {radii.map((radius) => (
            <Labeled key={radius} token={`--m4x-radius-${radius}`}>
              <div
                style={{
                  width: 'var(--m4x-spacing-16)',
                  height: 'var(--m4x-spacing-16)',
                  border: 'var(--m4x-border-width) solid var(--m4x-color-border-strong)',
                  borderRadius: `var(--m4x-radius-${radius})`,
                }}
              />
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Shadows">
        <div style={gridStyle}>
          {shadows.map((shadow) => (
            <Labeled key={shadow} token={`--m4x-shadow-${shadow}`}>
              <div
                style={{
                  width: 'var(--m4x-spacing-16)',
                  height: 'var(--m4x-spacing-16)',
                  borderRadius: 'var(--m4x-radius-md)',
                  background: 'var(--m4x-color-surface-raised)',
                  boxShadow: `var(--m4x-shadow-${shadow})`,
                }}
              />
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Blur">
        <div style={gridStyle}>
          {blurs.map((blur) => (
            <Labeled key={blur} token={`--m4x-blur-${blur}`}>
              <div
                style={{
                  position: 'relative',
                  width: 'var(--m4x-spacing-16)',
                  height: 'var(--m4x-spacing-16)',
                  overflow: 'hidden',
                  borderRadius: 'var(--m4x-radius-md)',
                  background:
                    'linear-gradient(90deg, var(--m4x-color-primary) 50%, var(--m4x-color-surface) 50%)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backdropFilter: `blur(var(--m4x-blur-${blur}))`,
                  }}
                />
              </div>
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Controls">
        <div style={gridStyle}>
          {controls.map((control) => (
            <Labeled key={control} token={`--m4x-control-size-${control}`}>
              <div
                style={{
                  width: '8rem',
                  height: `var(--m4x-control-size-${control})`,
                  borderRadius: 'var(--m4x-radius-full)',
                  background: 'var(--m4x-color-secondary)',
                }}
              />
            </Labeled>
          ))}
        </div>
      </Section>
      <Section title="Motion">
        <div style={gridStyle}>
          {[
            ...durations.map((name) => `duration-${name}`),
            ...easings.map((name) => `easing-${name}`),
          ].map((name) => (
            <Labeled key={name} token={`--m4x-${name}`}>
              <span>{name}</span>
            </Labeled>
          ))}
        </div>
      </Section>
    </main>
  ),
}
