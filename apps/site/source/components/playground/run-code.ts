import * as ui from '@dotm4x/ui'
import * as icons from '@dotm4x/ui/icons'
import * as React from 'react'
import type { ComponentType } from 'react'
import * as jsx from 'react/jsx-runtime'
import { transform } from 'sucrase'

// What the code may import. A playground has no packages of its own to install.
const modules: { [name: string]: unknown } = {
  react: React,
  'react/jsx-runtime': jsx,
  '@dotm4x/ui': ui,
  '@dotm4x/ui/icons': icons,
}

/**
 * Compiles a file written like a demo and gives back the component it exports: the default one, or
 * else the first function it exports. Throws what is wrong with it.
 */
export function runCode(code: string): ComponentType {
  const compiled = transform(code, {
    transforms: ['typescript', 'jsx', 'imports'],
    jsxRuntime: 'automatic',
    production: true,
  }).code
  const exports: { [name: string]: unknown } = {}
  const require = (name: string): unknown => {
    if (name in modules) {
      return modules[name]
    }

    throw new Error(`The playground cannot import "${name}". It has react and @dotm4x/ui.`)
  }

  // Running what somebody wrote is the point. It happens in a sandboxed frame, without access to
  // the site around it.
  // oxlint-disable-next-line typescript/no-implied-eval
  const run = new Function('require', 'exports', compiled) as (...args: unknown[]) => void
  run(require, exports)

  const found =
    exports.default ?? Object.values(exports).find((value) => typeof value === 'function')

  if (typeof found !== 'function') {
    throw new Error('Export a component, as in `export default function Example()`.')
  }

  return found as ComponentType
}
