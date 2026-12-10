import type { ComponentType } from 'react'

const modules = import.meta.glob<{ default: ComponentType }>(
  '../../documentation/content/**/demos/*.tsx',
)

/** Loads one example. Vite compiles only the one that is asked for. */
export function loadDemo(directory: string, file: string): Promise<{ default: ComponentType }> {
  const key = ['../../documentation/content', directory, 'demos', file].filter(Boolean).join('/')
  const load = modules[key]

  return load ? load() : Promise.reject(new Error(`There is no demo "${key}".`))
}
