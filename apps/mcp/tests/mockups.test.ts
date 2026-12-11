import * as Babel from '@babel/standalone'
import type { BrowserWorker } from '@cloudflare/puppeteer'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  buildMockupHtml,
  type MockupImage,
  MockupRenderError,
  validateMockupInput,
  validateSourceImports,
} from '../source/mockups.js'

const browserLauncher = vi.hoisted(() => ({ launch: vi.fn() }))
vi.mock('@cloudflare/puppeteer', () => browserLauncher)

const validTsx = `
  import { Button } from '@dotm4x/ui'
  export default function Mockup() {
    return <Button>Preview</Button>
  }
`
const componentStyleManifest = {
  Button: ['components/actions/button/button.css'],
  Card: ['components/layout/card/card.css', 'components/actions/button/button.css'],
}
const iconStyleManifest = {
  Check: ['icons/primitives/icon/icon.css'],
}

describe('mockup source validation', () => {
  it('accepts sources at the UTF-8 byte limits', () => {
    expect(() => {
      validateMockupInput('x'.repeat(32 * 1024), 'x'.repeat(16 * 1024))
    }).not.toThrow()
  })

  it('rejects sources that exceed UTF-8 byte limits, including multibyte text', () => {
    expect(() => {
      validateMockupInput('x'.repeat(32 * 1024 + 1), '')
    }).toThrow()
    expect(() => {
      validateMockupInput('é'.repeat(16 * 1024 + 1), '')
    }).toThrow()
    expect(() => {
      validateMockupInput('', 'x'.repeat(16 * 1024 + 1))
    }).toThrow()
    expect(() => {
      validateMockupInput('', 'é'.repeat(8 * 1024 + 1))
    }).toThrow()
  })

  it('rejects CSS that can load external resources', () => {
    expect(() => {
      validateMockupInput(validTsx, '@import "https://example.com/theme.css";')
    }).toThrow()
    expect(() => {
      validateMockupInput(validTsx, '.card { background: url(https://example.com/a.png) }')
    }).toThrow()
  })

  it('allows only the supported static imports and requires a default component export', () => {
    expect(() => {
      validateSourceImports(validTsx, Babel, componentStyleManifest, iconStyleManifest)
    }).not.toThrow()
    expect(() => {
      validateSourceImports(
        "import Button from 'https://example.com/button.js'; export default Button",
        Babel,
        componentStyleManifest,
        iconStyleManifest,
      )
    }).toThrow()
    expect(() => {
      validateSourceImports(
        "export { Button } from 'unknown-package'; export default () => null",
        Babel,
        componentStyleManifest,
        iconStyleManifest,
      )
    }).toThrow()
    expect(() => {
      validateSourceImports(
        "export default () => import('unknown-package')",
        Babel,
        componentStyleManifest,
        iconStyleManifest,
      )
    }).toThrow()
    expect(() => {
      validateSourceImports(
        'export const Mockup = () => null',
        Babel,
        componentStyleManifest,
        iconStyleManifest,
      )
    }).toThrow()
  })

  it('selects unique component styles by original names for aliased imports', () => {
    const tsx = `
      import { Button, Card as ProductCard } from '@dotm4x/ui'
      export default function Mockup() {
        return <ProductCard><Button>Save</Button></ProductCard>
      }
    `

    expect(validateSourceImports(tsx, Babel, componentStyleManifest, iconStyleManifest)).toEqual([
      'components/actions/button/button.css',
      'components/layout/card/card.css',
    ])
  })

  it('does not load component styles for type-only imports', () => {
    const tsx = `
      import type { ButtonProps } from '@dotm4x/ui'
      export default function Mockup() {
        return null
      }
    `

    expect(validateSourceImports(tsx, Babel, componentStyleManifest, iconStyleManifest)).toEqual([])
  })

  it('selects the complete style manifest for namespace imports', () => {
    const tsx = `
      import * as UI from '@dotm4x/ui'
      export default function Mockup() {
        return <UI.Button>Save</UI.Button>
      }
    `

    expect(validateSourceImports(tsx, Babel, componentStyleManifest, iconStyleManifest)).toEqual([
      'components/actions/button/button.css',
      'components/layout/card/card.css',
    ])
  })

  it('selects icon styles by original names for aliased imports', () => {
    const tsx = `
      import { Check as CheckIcon } from '@dotm4x/ui/icons'
      export default function Mockup() {
        return <CheckIcon />
      }
    `

    expect(validateSourceImports(tsx, Babel, componentStyleManifest, iconStyleManifest)).toEqual([
      'icons/primitives/icon/icon.css',
    ])
  })

  it('selects only icon styles for icon namespace imports', () => {
    const tsx = `
      import * as Icons from '@dotm4x/ui/icons'
      export default function Mockup() {
        return <Icons.Check />
      }
    `

    expect(validateSourceImports(tsx, Babel, componentStyleManifest, iconStyleManifest)).toEqual([
      'icons/primitives/icon/icon.css',
    ])
  })

  it('generates official styles for the public Button export', async () => {
    const { default: generatedStyles } = await import('../source/ui-styles.generated.json')

    expect(generatedStyles.uiComponentStyles.Button).toContain(
      'components/actions/button/button.css',
    )
  })

  it('generates official styles for the public Check icon export', async () => {
    const { default: generatedStyles } = await import('../source/ui-styles.generated.json')

    expect(generatedStyles.uiIconStyles.Check).toContain('icons/primitives/icon/icon.css')
  })

  it('sorts the generated component and icon style exports', async () => {
    const { default: generatedStyles } = await import('../source/ui-styles.generated.json')
    const componentExports = Object.keys(generatedStyles.uiComponentStyles)
    const iconExports = Object.keys(generatedStyles.uiIconStyles)

    expect(componentExports).toEqual([...componentExports].sort())
    expect(iconExports).toEqual([...iconExports].sort())
  })
})

describe('mockup HTML document', () => {
  it('uses pinned runtime assets, a bounded viewport, and a network-restrictive CSP', () => {
    const html = buildMockupHtml({ tsx: validTsx, css: '.card { color: red }' }, '0.1.0-alpha.7')

    expect(html).toContain('https://cdn.jsdelivr.net/npm/@babel/standalone@8.1.6/babel.min.js')
    expect(html).toContain('https://esm.sh/@dotm4x/ui@0.1.0-alpha.7')
    expect(html).toContain('https://esm.sh/react@19.3.1')
    expect(html).toContain('https://esm.sh/react-dom@19.3.1')
    expect(html).toContain('react/jsx-runtime')
    expect(html).toContain('react-dom":')
    expect(html).toContain('@dotm4x/ui@0.1.0-alpha.7/dist/styles/index.css')
    expect(html).toContain('@fontsource-variable/geist@5.3.0/index.css')
    expect(html).toContain('@fontsource-variable/geist-mono@5.3.0/index.css')
    expect(html).toContain('1440px')
    expect(html).toContain('900px')
    expect(html).toContain("connect-src 'none'")
    expect(html).toContain("form-action 'none'")
    expect(html).not.toContain('unsafe-eval')
  })

  it('escapes caller script and style terminators before embedding the source', () => {
    const html = buildMockupHtml(
      {
        tsx: 'export default () => <div>{"</script>"}</div>',
        css: '/* </style> */',
      },
      '0.1.0-alpha.7',
    )

    const sourcePayload =
      /<script id="mockup-source" type="application\/json"[^>]*>([\s\S]*?)<\/script>/.exec(
        html,
      )?.[1]

    expect(sourcePayload).toBeDefined()
    expect(sourcePayload).not.toContain('</script>')
    expect(sourcePayload).not.toContain('</style>')
  })

  it('shares module bindings with the separately injected renderer script', () => {
    const html = buildMockupHtml({ tsx: validTsx }, '0.1.0-alpha.7')

    expect(html).toContain('window.__mockupModules = mockupModules')
    expect(html).toContain('const modules = window.__mockupModules')
    expect(html).toContain('const root = window.__mockupRoot')
    expect(html).toContain('const ReactDOM = window.__mockupReactDOM')
  })

  it('provides the name helper required by the serialized worker-bundled validator', () => {
    const html = buildMockupHtml({ tsx: validTsx }, '0.1.0-alpha.7')

    expect(html).toContain(
      "const __name = (target, value) => Object.defineProperty(target, 'name', { value, configurable: true })",
    )
  })

  it('loads selected component stylesheets before mounting the mockup', () => {
    const html = buildMockupHtml({ tsx: validTsx }, '0.1.0-alpha.7')
    const stylesheetLoad = html.indexOf(
      'await Promise.all(componentStylePaths.map(loadComponentStylesheet))',
    )
    const componentMount = html.indexOf('ReactDOM.createRoot(root).render')

    expect(stylesheetLoad).toBeGreaterThanOrEqual(0)
    expect(componentMount).toBeGreaterThan(stylesheetLoad)
  })

  it('generates a syntactically valid browser module bootstrap', () => {
    const html = buildMockupHtml({ tsx: validTsx }, '0.1.0-alpha.7')
    const bootstrap = /<script type="module"[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1]

    expect(bootstrap).toBeDefined()
    expect(() => {
      Babel.transform(bootstrap ?? '', { filename: 'mockup-bootstrap.js', sourceType: 'module' })
    }).not.toThrow()
  })
})

describe('Browser Run mockup rendering', () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  let requestHandler:
    | ((request: {
        url: () => string
        resourceType: () => string
        continue: () => Promise<void>
        abort: () => Promise<void>
      }) => void)
    | undefined
  let page: {
    setViewport: ReturnType<typeof vi.fn>
    setRequestInterception: ReturnType<typeof vi.fn>
    on: ReturnType<typeof vi.fn>
    setContent: ReturnType<typeof vi.fn>
    waitForFunction: ReturnType<typeof vi.fn>
    evaluate: ReturnType<typeof vi.fn>
    screenshot: ReturnType<typeof vi.fn>
  }
  let browser: {
    newPage: ReturnType<typeof vi.fn>
    close: ReturnType<typeof vi.fn>
  }

  beforeEach(() => {
    requestHandler = undefined
    page = {
      setViewport: vi.fn().mockResolvedValue(undefined),
      setRequestInterception: vi.fn().mockResolvedValue(undefined),
      on: vi.fn((_event: string, handler: typeof requestHandler) => {
        requestHandler = handler ?? undefined
      }),
      setContent: vi.fn().mockResolvedValue(undefined),
      waitForFunction: vi.fn().mockResolvedValue(undefined),
      evaluate: vi.fn().mockResolvedValue(null),
      screenshot: vi.fn().mockResolvedValue(png),
    }
    browser = {
      newPage: vi.fn().mockResolvedValue(page),
      close: vi.fn().mockResolvedValue(undefined),
    }
    browserLauncher.launch.mockReset().mockResolvedValue(browser)
  })

  it('captures a PNG at the fixed viewport and closes the fresh browser', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    const binding: BrowserWorker = { fetch }
    const image: MockupImage = await renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', binding)

    expect(image).toEqual({
      data: png,
      mimeType: 'image/png',
      version: '0.1.0-alpha.7',
      width: 1440,
      height: 900,
    })
    expect(page.setViewport).toHaveBeenCalledWith({
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
    })
    expect(browser.close).toHaveBeenCalledOnce()
  })

  it('aborts browser requests outside the pinned CDN assets', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    const binding: BrowserWorker = { fetch }
    await renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', binding)

    const request = (url: string, resourceType = 'script') => ({
      url: () => url,
      resourceType: () => resourceType,
      continue: vi.fn().mockResolvedValue(undefined),
      abort: vi.fn().mockResolvedValue(undefined),
    })
    const babelRequest = request(
      'https://cdn.jsdelivr.net/npm/@babel/standalone@8.1.6/babel.min.js',
    )
    const uiBundleRequest = request(
      'https://esm.sh/@dotm4x/ui@0.1.0-alpha.7/X-ZXJlYWN0LHJlYWN0LWRvbQ/es2022/ui.bundle.mjs',
    )
    const fontRequest = request(
      'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.3.0/index.css',
      'stylesheet',
    )
    const uiStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/styles/index.css',
      'stylesheet',
    )
    const componentStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/components/actions/button/button.css',
      'stylesheet',
    )
    const iconStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/icons/primitives/icon/icon.css',
      'stylesheet',
    )
    const queryInjectedComponentStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/components/actions/button/button.css?source=caller-code',
      'stylesheet',
    )
    const nestedUiStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/styles/tokens/colors.css',
      'stylesheet',
    )
    const fontFileRequest = request(
      'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.3.0/files/geist-latin-wght-normal.woff2',
      'font',
    )
    const arbitraryUiStylesheetRequest = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/styles/exfil.css',
      'stylesheet',
    )
    const queryInjectedFontRequest = request(
      'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.3.0/index.css?source=caller-code',
      'stylesheet',
    )
    const arbitraryFontFileRequest = request(
      'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.3.0/files/exfil.woff2',
      'font',
    )
    const lookalikeRequest = request(
      'https://esm.sh/other-package/@dotm4x/ui@0.1.0-alpha.7/attack.mjs',
    )
    const spoofedVersionRequest = request('https://esm.sh/react@19.3.1-evil/attack.mjs')
    const scriptWithStylesheetPath = request(
      'https://cdn.jsdelivr.net/npm/@dotm4x/ui@0.1.0-alpha.7/dist/attack.js',
    )
    const unknownRequest = request('https://example.com/image.png')

    requestHandler?.(babelRequest)
    requestHandler?.(uiBundleRequest)
    requestHandler?.(fontRequest)
    requestHandler?.(uiStylesheetRequest)
    requestHandler?.(componentStylesheetRequest)
    requestHandler?.(iconStylesheetRequest)
    requestHandler?.(queryInjectedComponentStylesheetRequest)
    requestHandler?.(nestedUiStylesheetRequest)
    requestHandler?.(fontFileRequest)
    requestHandler?.(arbitraryUiStylesheetRequest)
    requestHandler?.(queryInjectedFontRequest)
    requestHandler?.(arbitraryFontFileRequest)
    requestHandler?.(lookalikeRequest)
    requestHandler?.(spoofedVersionRequest)
    requestHandler?.(scriptWithStylesheetPath)
    requestHandler?.(unknownRequest)

    expect(babelRequest.continue).toHaveBeenCalledOnce()
    expect(uiBundleRequest.continue).toHaveBeenCalledOnce()
    expect(fontRequest.continue).toHaveBeenCalledOnce()
    expect(uiStylesheetRequest.continue).toHaveBeenCalledOnce()
    expect(componentStylesheetRequest.continue).toHaveBeenCalledOnce()
    expect(iconStylesheetRequest.continue).toHaveBeenCalledOnce()
    expect(queryInjectedComponentStylesheetRequest.abort).toHaveBeenCalledOnce()
    expect(nestedUiStylesheetRequest.continue).toHaveBeenCalledOnce()
    expect(fontFileRequest.continue).toHaveBeenCalledOnce()
    expect(arbitraryUiStylesheetRequest.abort).toHaveBeenCalledOnce()
    expect(queryInjectedFontRequest.abort).toHaveBeenCalledOnce()
    expect(arbitraryFontFileRequest.abort).toHaveBeenCalledOnce()
    expect(lookalikeRequest.abort).toHaveBeenCalledOnce()
    expect(spoofedVersionRequest.abort).toHaveBeenCalledOnce()
    expect(scriptWithStylesheetPath.abort).toHaveBeenCalledOnce()
    expect(unknownRequest.abort).toHaveBeenCalledOnce()
  })

  it('returns an explicit render failure when the page reports a compile error', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    page.evaluate.mockResolvedValue('true')

    await expect(renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })).rejects.toThrow(
      /could not be rendered/i,
    )
    expect(browser.close).toHaveBeenCalledOnce()
  })

  it('returns an explicit timeout failure and closes the browser', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    page.waitForFunction.mockRejectedValue(new Error('Waiting failed: 15000ms exceeded'))

    await expect(renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })).rejects.toThrow(
      /timed out/i,
    )
    expect(browser.close).toHaveBeenCalledOnce()
  })

  it.each([
    [
      'browser launch',
      () => browserLauncher.launch.mockReturnValue(new Promise<never>(() => undefined)),
    ],
    ['page creation', () => browser.newPage.mockReturnValue(new Promise<never>(() => undefined))],
    ['viewport setup', () => page.setViewport.mockReturnValue(new Promise<never>(() => undefined))],
    [
      'request interception setup',
      () => page.setRequestInterception.mockReturnValue(new Promise<never>(() => undefined)),
    ],
    ['page evaluation', () => page.evaluate.mockReturnValue(new Promise<never>(() => undefined))],
  ])('times out when %s hangs', async (_operation, stall) => {
    const { renderMockup } = await import('../source/mockups.js')
    stall()
    vi.useFakeTimers()

    try {
      let failure: unknown
      const rendering = renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })
      void rendering.catch((error: unknown) => {
        failure = error
      })
      await vi.advanceTimersByTimeAsync(15_000)

      expect(failure).toBeInstanceOf(MockupRenderError)
      expect((failure as MockupRenderError).code).toBe('timeout')
      if (_operation !== 'browser launch') {
        expect(browser.close).toHaveBeenCalledOnce()
      }
    } finally {
      vi.useRealTimers()
    }
  })

  it('closes a Browser Run session that resolves after launch times out', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    let resolveLaunch: (value: typeof browser) => void = () => undefined
    browserLauncher.launch.mockReturnValue(
      new Promise<typeof browser>((resolve) => {
        resolveLaunch = resolve
      }),
    )
    vi.useFakeTimers()

    try {
      let failure: unknown
      const rendering = renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })
      void rendering.catch((error: unknown) => {
        failure = error
      })
      await vi.advanceTimersByTimeAsync(15_000)

      expect(failure).toBeInstanceOf(MockupRenderError)
      expect((failure as MockupRenderError).code).toBe('timeout')

      resolveLaunch(browser)
      await Promise.resolve()
      await Promise.resolve()
      expect(browser.close).toHaveBeenCalledOnce()
    } finally {
      vi.useRealTimers()
    }
  })

  it('does not wait beyond the deadline for browser cleanup', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    browser.close.mockReturnValue(new Promise<never>(() => undefined))
    vi.useFakeTimers()

    try {
      let failure: unknown
      const rendering = renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })
      void rendering.catch((error: unknown) => {
        failure = error
      })
      await vi.advanceTimersByTimeAsync(15_000)

      expect(failure).toBeInstanceOf(MockupRenderError)
      expect((failure as MockupRenderError).code).toBe('timeout')
    } finally {
      vi.useRealTimers()
    }
  })

  it('surfaces Browser Run quota errors without retrying another provider', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    browserLauncher.launch.mockRejectedValue(new Error('Browser Run daily quota exceeded'))

    await expect(renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })).rejects.toThrow(
      /quota/i,
    )
  })

  it('rejects invalid PNG output', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    page.screenshot.mockResolvedValue(new Uint8Array([1, 2, 3]))

    await expect(renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })).rejects.toThrow(
      /PNG/i,
    )
    expect(browser.close).toHaveBeenCalledOnce()
  })

  it('times out and closes the browser when the screenshot hangs', async () => {
    const { renderMockup } = await import('../source/mockups.js')
    const screenshotPromise = new Promise<Uint8Array>((resolve) => {
      setTimeout(() => {
        resolve(png)
      }, 30_000)
    })
    page.screenshot.mockReturnValue(screenshotPromise)
    vi.useFakeTimers()

    try {
      let failure: unknown
      const rendering = renderMockup({ tsx: validTsx }, '0.1.0-alpha.7', { fetch })
      void rendering.catch((error: unknown) => {
        failure = error
      })
      await vi.advanceTimersByTimeAsync(15_000)

      expect(failure).toBeInstanceOf(MockupRenderError)
      expect((failure as MockupRenderError).code).toBe('timeout')
      expect(browser.close).toHaveBeenCalledOnce()
    } finally {
      vi.useRealTimers()
    }
  })
})
