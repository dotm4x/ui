'use client'

import {
  Button,
  Check,
  CopyButton,
  Menu,
  MorphIcon,
  Pause,
  Play,
  Plus,
  X,
} from '@rayscale/frontier'
import { type ReactElement, useEffect, useState } from 'react'

import { sitePath } from '#/site-path.js'

const install = 'pnpm add @rayscale/frontier'

// Each one turns into the next, so the first thing on the page moves with a purpose.
const shapes = [Play, Pause, X, Menu, Plus, Check]

export function Hero(): ReactElement {
  const [step, setStep] = useState(0)
  const shape = shapes[step % shapes.length] ?? Play

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const timer = setInterval(() => {
      setStep((current) => current + 1)
    }, 2200)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="hero__text">
        <h1 id="home-title">Change the look. Keep the manners.</h1>
        <p className="hero__lead">
          Themes decide how it looks, and the guidelines decide how it behaves. Components, icons,
          and an MCP server your assistant can read.
        </p>
        <div className="hero__actions">
          <Button asChild>
            <a href={sitePath('/documentation/installation')}>Get started</a>
          </Button>
          <Button asChild variant="outline">
            <a href={sitePath('/documentation/components')}>Browse components</a>
          </Button>
        </div>
        <div className="hero__install">
          <code>{install}</code>
          <CopyButton label="Copy the install command" showLabel={false} value={install} />
        </div>
      </div>
      <button
        aria-label="Change the shape"
        className="hero__stage"
        type="button"
        onClick={() => {
          setStep(step + 1)
        }}
      >
        <MorphIcon icon={shape} size="100%" />
      </button>
    </section>
  )
}
