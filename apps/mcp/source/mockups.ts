import type * as BabelStandalone from '@babel/standalone'
import { launch } from '@cloudflare/puppeteer'
import type { Browser, BrowserWorker } from '@cloudflare/puppeteer'

import generatedStyles from './ui-styles.generated.json'

const maximumTsxBytes = 32 * 1024
const maximumCssBytes = 16 * 1024
const babelUrl = 'https://cdn.jsdelivr.net/npm/@babel/standalone@8.1.6/babel.min.js'
const reactVersion = '19.3.1'
const fontVersion = '5.3.0'
const { uiComponentStyles, uiIconStyles, uiStylePaths } = generatedStyles

export interface MockupInput {
  tsx: string
  css?: string
}

export interface MockupImage {
  data: Uint8Array
  mimeType: 'image/png'
  version: string
  width: 1440
  height: 900
}

export class MockupRenderError extends Error {
  public constructor(
    public readonly code: 'quota' | 'timeout' | 'render',
    message: string,
  ) {
    super(message)
    this.name = 'MockupRenderError'
  }
}

export function validateMockupInput(tsx: string, css = ''): void {
  const encoder = new TextEncoder()

  if (encoder.encode(tsx).byteLength > maximumTsxBytes) {
    throw new Error('TSX source exceeds the 32 KiB limit.')
  }

  if (encoder.encode(css).byteLength > maximumCssBytes) {
    throw new Error('CSS source exceeds the 16 KiB limit.')
  }

  if (/@import\b|url\s*\(/i.test(css)) {
    throw new Error('CSS imports and external URLs are not supported.')
  }
}

export function validateSourceImports(
  tsx: string,
  babel: typeof BabelStandalone,
  componentStyles: { readonly [key: string]: readonly string[] },
  iconStyles: { readonly [key: string]: readonly string[] },
): string[] {
  const result = babel.transform(tsx, {
    filename: 'mockup.tsx',
    sourceType: 'module',
    presets: ['typescript', ['react', { runtime: 'classic' }]],
    ast: true,
    code: false,
  })

  if (!result?.ast) {
    throw new Error('Could not parse the mockup component.')
  }

  const allowedSources = new Set(['@dotm4x/ui', '@dotm4x/ui/icons', 'react'])
  const defaultExport: { found: boolean } = { found: false }
  const stylesheetPaths = new Set<string>()
  const namespaceImports = { component: false, icon: false }

  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(visit)

      return
    }

    if (!value || typeof value !== 'object') {
      return
    }

    const node = value as { [key: string]: unknown }

    if (node.type === 'ImportDeclaration') {
      const importDeclaration = node as {
        importKind?: unknown
        source?: { value?: unknown }
        specifiers?: unknown[]
      }
      const source = importDeclaration.source

      if (typeof source?.value !== 'string' || !allowedSources.has(source.value)) {
        throw new Error('Only @dotm4x/ui, @dotm4x/ui/icons, and react imports are supported.')
      }

      if (
        (source.value === '@dotm4x/ui' || source.value === '@dotm4x/ui/icons') &&
        importDeclaration.importKind !== 'type'
      ) {
        const styles = source.value === '@dotm4x/ui' ? componentStyles : iconStyles
        const markNamespaceImport = () => {
          if (source.value === '@dotm4x/ui') {
            namespaceImports.component = true
          } else {
            namespaceImports.icon = true
          }
        }

        if (!importDeclaration.specifiers?.length) {
          markNamespaceImport()
        }

        for (const value of importDeclaration.specifiers ?? []) {
          const specifier = value as {
            imported?: { name?: unknown; value?: unknown }
            importKind?: unknown
            type?: unknown
          }

          if (specifier.importKind === 'type') {
            continue
          }

          if (specifier.type === 'ImportNamespaceSpecifier') {
            markNamespaceImport()
            continue
          }

          if (specifier.type === 'ImportSpecifier') {
            const importedName =
              typeof specifier.imported?.name === 'string'
                ? specifier.imported.name
                : specifier.imported?.value

            if (typeof importedName === 'string') {
              for (const path of styles[importedName] ?? []) {
                stylesheetPaths.add(path)
              }
            }
          }
        }
      }
    }

    if (node.type === 'ExportDefaultDeclaration') {
      defaultExport.found = true
    }

    if (
      node.type === 'ExportAllDeclaration' ||
      (node.type === 'ExportNamedDeclaration' && node.source)
    ) {
      throw new Error('Re-exporting from another module is not supported.')
    }

    if (
      node.type === 'ImportExpression' ||
      (node.type === 'CallExpression' &&
        (node.callee as { type?: string } | undefined)?.type === 'Import') ||
      (node.type === 'MetaProperty' &&
        (node.meta as { name?: string } | undefined)?.name === 'import') ||
      (node.type === 'CallExpression' &&
        (node.callee as { type?: string; name?: string } | undefined)?.name === 'require')
    ) {
      throw new Error('Dynamic module loading is not supported.')
    }

    for (const [key, child] of Object.entries(node)) {
      if (key !== 'loc' && key !== 'comments' && key !== 'tokens') {
        visit(child)
      }
    }
  }

  visit(result.ast)

  if (!defaultExport.found) {
    throw new Error('The TSX source must have a default component export.')
  }

  if (namespaceImports.component) {
    for (const path of Object.values(componentStyles).flat()) {
      stylesheetPaths.add(path)
    }
  }

  if (namespaceImports.icon) {
    for (const path of Object.values(iconStyles).flat()) {
      stylesheetPaths.add(path)
    }
  }

  return [...stylesheetPaths].sort()
}

export function buildMockupHtml(input: MockupInput, version: string): string {
  validateMockupInput(input.tsx, input.css)

  const nonce = crypto.randomUUID().replaceAll('-', '')
  const versionPath = encodeURIComponent(version)
  const reactUrl = `https://esm.sh/react@${reactVersion}?bundle`
  const reactJsxRuntimeUrl = `https://esm.sh/react@${reactVersion}/jsx-runtime?bundle`
  const reactDomPackageUrl = `https://esm.sh/react-dom@${reactVersion}?bundle&external=react`
  const reactDomUrl = `https://esm.sh/react-dom@${reactVersion}/client?bundle&external=react`
  const uiUrl = `https://esm.sh/@dotm4x/ui@${versionPath}?bundle&external=react,react-dom`
  const iconsUrl = `https://esm.sh/@dotm4x/ui@${versionPath}/icons?bundle&external=react,react-dom`
  const stylesheetUrl = `https://cdn.jsdelivr.net/npm/@dotm4x/ui@${versionPath}/dist/styles/index.css`
  const geistFontUrl = `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@${fontVersion}/index.css`
  const geistMonoFontUrl = `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist-mono@${fontVersion}/index.css`
  const contentSecurityPolicy = [
    "default-src 'none'",
    `script-src 'nonce-${nonce}' https://cdn.jsdelivr.net https://esm.sh`,
    `style-src 'unsafe-inline' https://cdn.jsdelivr.net`,
    'font-src https://cdn.jsdelivr.net',
    "img-src 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'",
  ].join('; ')
  const payload = JSON.stringify({ tsx: input.tsx, css: input.css ?? '' }).replace(
    /[<>&\u2028\u2029]/g,
    (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`,
  )

  const browserValidator = validateSourceImports.toString()

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=1440, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">
    <title>UI mockup</title>
    <link rel="stylesheet" href="${geistFontUrl}">
    <link rel="stylesheet" href="${geistMonoFontUrl}">
    <link rel="stylesheet" href="${stylesheetUrl}">
    <script type="importmap" nonce="${nonce}">${JSON.stringify({
      imports: {
        react: reactUrl,
        'react/jsx-runtime': reactJsxRuntimeUrl,
        'react-dom': reactDomPackageUrl,
        'react-dom/client': reactDomUrl,
        '@dotm4x/ui': uiUrl,
        '@dotm4x/ui/icons': iconsUrl,
      },
    })}</script>
    <style nonce="${nonce}">
      html, body, #root { width: 1440px; height: 900px; margin: 0; overflow: hidden; }
      #root { position: relative; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script id="mockup-source" type="application/json" nonce="${nonce}">${payload}</script>
    <script src="${babelUrl}" nonce="${nonce}"></script>
    <script type="module" nonce="${nonce}">
      import * as ReactModule from 'react';
      import * as ReactDOM from 'react-dom/client';
      import * as Dotm4xUI from '@dotm4x/ui';
      import * as Dotm4xIcons from '@dotm4x/ui/icons';

      const mockupModules = {
        react: ReactModule,
        '@dotm4x/ui': Dotm4xUI,
        '@dotm4x/ui/icons': Dotm4xIcons
      };
      const root = document.getElementById('root');
      window.__mockupModules = mockupModules;
      window.__mockupRoot = root;
      window.__mockupReactDOM = ReactDOM;
      const source = JSON.parse(document.getElementById('mockup-source').textContent);
      const uiComponentStyles = ${JSON.stringify(uiComponentStyles)};
      const uiIconStyles = ${JSON.stringify(uiIconStyles)};
      const componentStylesheetPrefix = ${JSON.stringify(
        `https://cdn.jsdelivr.net/npm/@dotm4x/ui@${versionPath}/dist/`,
      )};
      const __name = (target, value) => Object.defineProperty(target, 'name', { value, configurable: true });
      const validateSourceImports = (${browserValidator});

      const loadComponentStylesheet = (path) => new Promise((resolve, reject) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = componentStylesheetPrefix + path;
        link.onload = resolve;
        link.onerror = () => reject(new Error('Could not load a UI component stylesheet.'));
        document.head.append(link);
      });

      const fail = () => {
        root.dataset.mockupError = 'true';
        root.textContent = 'The mockup could not be rendered.';
      };

      window.addEventListener('error', fail);
      window.addEventListener('unhandledrejection', fail);

      try {
        const componentStylePaths = validateSourceImports(
          source.tsx,
          Babel,
          uiComponentStyles,
          uiIconStyles
        );
        await Promise.all(componentStylePaths.map(loadComponentStylesheet));
        const compiled = Babel.transform(source.tsx, {
          filename: 'mockup.tsx',
          sourceType: 'module',
          presets: ['typescript', ['react', { runtime: 'classic' }]],
          plugins: ['transform-modules-commonjs']
        }).code;
        const style = document.createElement('style');
        style.nonce = '${nonce}';
        style.textContent = source.css;
        document.head.append(style);

        const script = document.createElement('script');
        script.nonce = '${nonce}';
        script.textContent = \`(() => {
          const modules = window.__mockupModules;
          const root = window.__mockupRoot;
          const ReactDOM = window.__mockupReactDOM;
          const React = modules.react.default ?? modules.react;
          const module = { exports: {} };
          const exports = module.exports;
          const require = (name) => {
            if (name === 'react') return modules.react;
            if (name === '@dotm4x/ui') return modules['@dotm4x/ui'];
            if (name === '@dotm4x/ui/icons') return modules['@dotm4x/ui/icons'];
            throw new Error('Unsupported module');
          };
          \${compiled}
          const component = module.exports.default;
          if (!component) throw new Error('Missing default component');
          ReactDOM.createRoot(root).render(React.createElement(component));
        })();\`;
        document.body.append(script);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (!root.dataset.mockupError) root.dataset.mockupReady = 'true';
        }));
      } catch {
        fail();
      }
    </script>
  </body>
</html>`
}

function isAllowedRequest(requestUrl: string, resourceType: string, version: string): boolean {
  let url: URL

  try {
    url = new URL(requestUrl)
  } catch {
    return false
  }

  if (resourceType === 'script') {
    if (url.href === babelUrl) {
      return true
    }

    const versionPath = encodeURIComponent(version)
    const esmUrls = new Set([
      `https://esm.sh/@dotm4x/ui@${versionPath}?bundle&external=react,react-dom`,
      `https://esm.sh/@dotm4x/ui@${versionPath}/icons?bundle&external=react,react-dom`,
      `https://esm.sh/@dotm4x/ui@${versionPath}/X-ZXJlYWN0LHJlYWN0LWRvbQ/es2022/ui.bundle.mjs`,
      `https://esm.sh/@dotm4x/ui@${versionPath}/X-ZXJlYWN0LHJlYWN0LWRvbQ/es2022/icons.bundle.mjs`,
      `https://esm.sh/react@${reactVersion}?bundle`,
      `https://esm.sh/react@${reactVersion}/jsx-runtime?bundle`,
      `https://esm.sh/react@${reactVersion}/es2022/react.bundle.mjs`,
      `https://esm.sh/react@${reactVersion}/es2022/jsx-runtime.bundle.mjs`,
      `https://esm.sh/react-dom@${reactVersion}?bundle&external=react`,
      `https://esm.sh/react-dom@${reactVersion}/client?bundle&external=react`,
      `https://esm.sh/react-dom@${reactVersion}/X-ZXJlYWN0/es2022/react-dom.bundle.mjs`,
      `https://esm.sh/react-dom@${reactVersion}/X-ZXJlYWN0/es2022/client.bundle.mjs`,
    ])

    return esmUrls.has(url.href)
  }

  if (resourceType === 'stylesheet') {
    const uiStylesheetPaths = [
      'index.css',
      'fonts.css',
      'tokens/blur.css',
      'tokens/borders.css',
      'tokens/controls.css',
      'tokens/focus.css',
      'tokens/layers.css',
      'tokens/layout.css',
      'tokens/motion.css',
      'tokens/colors.css',
      'tokens/fields.css',
      'tokens/radii.css',
      'tokens/shadows.css',
      'tokens/spacing.css',
      'tokens/typeface.css',
    ]
    const allowedStylesheets = new Set([
      ...uiStylesheetPaths.map(
        (path) =>
          `https://cdn.jsdelivr.net/npm/@dotm4x/ui@${encodeURIComponent(version)}/dist/styles/${path}`,
      ),
      `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@${fontVersion}/index.css`,
      `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist-mono@${fontVersion}/index.css`,
      ...uiStylePaths.map(
        (path) =>
          `https://cdn.jsdelivr.net/npm/@dotm4x/ui@${encodeURIComponent(version)}/dist/${path}`,
      ),
    ])

    return allowedStylesheets.has(url.href)
  }

  if (resourceType === 'font') {
    const geistFontFiles = [
      'geist-cyrillic-ext-wght-normal.woff2',
      'geist-cyrillic-wght-normal.woff2',
      'geist-vietnamese-wght-normal.woff2',
      'geist-latin-ext-wght-normal.woff2',
      'geist-latin-wght-normal.woff2',
    ]
    const geistMonoFontFiles = [
      'geist-mono-cyrillic-ext-wght-normal.woff2',
      'geist-mono-cyrillic-wght-normal.woff2',
      'geist-mono-symbols2-wght-normal.woff2',
      'geist-mono-vietnamese-wght-normal.woff2',
      'geist-mono-latin-ext-wght-normal.woff2',
      'geist-mono-latin-wght-normal.woff2',
    ]
    const allowedFonts = new Set([
      ...geistFontFiles.map(
        (file) =>
          `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@${fontVersion}/files/${file}`,
      ),
      ...geistMonoFontFiles.map(
        (file) =>
          `https://cdn.jsdelivr.net/npm/@fontsource-variable/geist-mono@${fontVersion}/files/${file}`,
      ),
    ])

    return allowedFonts.has(url.href)
  }

  return false
}

function toRenderError(error: unknown): MockupRenderError {
  const message = error instanceof Error ? error.message : ''

  if (/quota|rate.?limit|too many|concurren|429/i.test(message)) {
    return new MockupRenderError('quota', 'Browser Run rendering quota is exhausted.')
  }

  if (/timeout|timed out|exceeded/i.test(message)) {
    return new MockupRenderError('timeout', 'Mockup rendering timed out.')
  }

  return new MockupRenderError('render', 'The mockup could not be rendered.')
}

function withTimeout<T>(operation: Promise<T>, timeout: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new MockupRenderError('timeout', 'Mockup rendering timed out.'))
    }, timeout)

    operation.then(
      (value) => {
        clearTimeout(timer)
        resolve(value)
      },
      (error: unknown) => {
        clearTimeout(timer)
        reject(error instanceof Error ? error : new Error(String(error)))
      },
    )
  })
}

export async function renderMockup(
  input: MockupInput,
  contentVersion: string,
  browserBinding: BrowserWorker,
): Promise<MockupImage> {
  validateMockupInput(input.tsx, input.css)

  let browser: Browser | undefined
  const deadline = Date.now() + 15_000
  const timeRemaining = () => {
    const remaining = deadline - Date.now()

    if (remaining <= 0) {
      throw new MockupRenderError('timeout', 'Mockup rendering timed out.')
    }

    return remaining
  }

  const withRenderDeadline = <T>(operation: (timeout: number) => Promise<T>): Promise<T> => {
    const timeout = timeRemaining()

    return withTimeout(operation(timeout), timeout)
  }

  try {
    const launchOperation = launch(browserBinding)
    let activeBrowser: Browser

    try {
      activeBrowser = await withRenderDeadline(() => launchOperation)
    } catch (error) {
      if (error instanceof MockupRenderError && error.code === 'timeout') {
        void launchOperation.then(
          (lateBrowser) => {
            void lateBrowser.close().catch((closeError: unknown) => {
              console.error(
                'Failed to close a Browser Run session after a launch timeout.',
                closeError,
              )
            })
          },
          (launchError: unknown) => {
            console.error('Browser Run launch failed after its timeout.', launchError)
          },
        )
      }

      throw error
    }

    browser = activeBrowser

    const page = await withRenderDeadline(() => activeBrowser.newPage())
    await withRenderDeadline(() =>
      page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 }),
    )
    await withRenderDeadline(() => page.setRequestInterception(true))
    let requestFailure: Error | undefined
    page.on('request', (request) => {
      const operation = isAllowedRequest(request.url(), request.resourceType(), contentVersion)
        ? request.continue()
        : request.abort()

      void operation.catch((error: unknown) => {
        requestFailure = error instanceof Error ? error : new Error(String(error))
      })
    })
    await withRenderDeadline((timeout) =>
      page.setContent(buildMockupHtml(input, contentVersion), {
        waitUntil: 'load',
        timeout,
      }),
    )
    await withRenderDeadline((timeout) =>
      page.waitForFunction(
        () => {
          const root = document.getElementById('root')

          return Boolean(root?.dataset.mockupReady ?? root?.dataset.mockupError)
        },
        { timeout },
      ),
    )

    if (requestFailure) {
      throw requestFailure
    }

    const error = await withRenderDeadline(() =>
      page.evaluate(() => document.getElementById('root')?.dataset.mockupError ?? null),
    )

    if (error) {
      throw new MockupRenderError('render', 'The mockup could not be rendered.')
    }

    const data = await withRenderDeadline(() => page.screenshot({ type: 'png', fullPage: false }))

    if (
      data.byteLength < 8 ||
      data[0] !== 0x89 ||
      data[1] !== 0x50 ||
      data[2] !== 0x4e ||
      data[3] !== 0x47 ||
      data[4] !== 0x0d ||
      data[5] !== 0x0a ||
      data[6] !== 0x1a ||
      data[7] !== 0x0a
    ) {
      throw new MockupRenderError('render', 'The browser did not return a valid PNG.')
    }

    if (data.byteLength > 4 * 1024 * 1024) {
      throw new MockupRenderError('render', 'The rendered image exceeds the 4 MiB limit.')
    }

    return {
      data,
      mimeType: 'image/png',
      version: contentVersion,
      width: 1440,
      height: 900,
    }
  } catch (error) {
    if (error instanceof MockupRenderError) {
      throw error
    }

    throw toRenderError(error)
  } finally {
    if (browser) {
      await withTimeout(browser.close(), Math.max(deadline - Date.now(), 0))
    }
  }
}
