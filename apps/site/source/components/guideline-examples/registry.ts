import { type ComponentType, lazy, type LazyExoticComponent } from 'react'

import type { TExampleProps } from './types.ts'

/** The live example of each pair, by the name that a guideline gives it. */
export const examples: ReadonlyMap<
  string,
  LazyExoticComponent<ComponentType<TExampleProps>>
> = new Map([
  ['colors-primary-role', lazy(() => import('./examples/colors-primary-role.tsx'))],
  ['colors-status-alone', lazy(() => import('./examples/colors-status-alone.tsx'))],
  ['colors-status-contrast', lazy(() => import('./examples/colors-status-contrast.tsx'))],
  ['forms-error-placement', lazy(() => import('./examples/forms-error-placement.tsx'))],
  ['forms-label', lazy(() => import('./examples/forms-label.tsx'))],
  ['forms-validation-timing', lazy(() => import('./examples/forms-validation-timing.tsx'))],
  ['hierarchy-alignment', lazy(() => import('./examples/hierarchy-alignment.tsx'))],
  ['hierarchy-current', lazy(() => import('./examples/hierarchy-current.tsx'))],
  ['hierarchy-depth', lazy(() => import('./examples/hierarchy-depth.tsx'))],
  ['hierarchy-disclosure', lazy(() => import('./examples/hierarchy-disclosure.tsx'))],
  ['motion-exit', lazy(() => import('./examples/motion-exit.tsx'))],
  ['motion-first-frame', lazy(() => import('./examples/motion-first-frame.tsx'))],
  ['motion-purpose', lazy(() => import('./examples/motion-purpose.tsx'))],
  ['shape-full-rounding', lazy(() => import('./examples/shape-full-rounding.tsx'))],
  ['shape-nested-radius', lazy(() => import('./examples/shape-nested-radius.tsx'))],
  ['typeface-case', lazy(() => import('./examples/typeface-case.tsx'))],
  ['typeface-emphasis', lazy(() => import('./examples/typeface-emphasis.tsx'))],
  ['writing-action', lazy(() => import('./examples/writing-action.tsx'))],
  ['writing-confirmation', lazy(() => import('./examples/writing-confirmation.tsx'))],
  ['writing-empty', lazy(() => import('./examples/writing-empty.tsx'))],
  ['writing-error', lazy(() => import('./examples/writing-error.tsx'))],
  ['writing-label', lazy(() => import('./examples/writing-label.tsx'))],
])

/** Examples that show a movement, so people can play them. The others are only illustrations. */
export const interactiveExamples: ReadonlySet<string> = new Set([
  'hierarchy-current',
  'motion-exit',
  'motion-first-frame',
  'motion-purpose',
])
