import { readFile } from 'node:fs/promises'
import { join, sep } from 'node:path'

import ts from 'typescript'

export const dynamic = 'force-static'

const marker = `${sep}node_modules${sep}`

/** Where a declaration sits for the editor: as if every package were installed flat. */
function virtualPath(file: string): string {
  const at = file.lastIndexOf(marker)

  if (at !== -1) {
    return `/node_modules/${file.slice(at + marker.length).replaceAll(sep, '/')}`
  }

  const ui = file.lastIndexOf(`${sep}packages${sep}ui${sep}`)

  return ui === -1
    ? file
    : `/node_modules/@dotm4x/ui/${file.slice(ui + `${sep}packages${sep}ui${sep}`.length)}`
}

/**
 * Every declaration the code of the playground can reach, in one file the editor reads for its
 * completions and errors. TypeScript itself says which they are.
 */
export async function GET(): Promise<Response> {
  const entry = join(process.cwd(), 'playground-entry.tsx')
  const source =
    "import * as ui from '@dotm4x/ui'\nimport * as icons from '@dotm4x/ui/icons'\nimport * as react from 'react'\nimport * as jsx from 'react/jsx-runtime'\nexport const all = [ui, icons, react, jsx]\n"
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    types: [],
    skipLibCheck: true,
    noEmit: true,
  }
  const host = ts.createCompilerHost(options)
  const read = host.getSourceFile.bind(host)
  host.getSourceFile = (file, version, ...rest) =>
    file === entry ? ts.createSourceFile(file, source, version) : read(file, version, ...rest)
  const exists = host.fileExists.bind(host)
  host.fileExists = (file) => file === entry || exists(file)

  const files: { [path: string]: string } = {}
  const packages = new Set<string>()

  for (const found of ts.createProgram([entry], options, host).getSourceFiles()) {
    if (found.fileName === entry) {
      continue
    }

    const path = virtualPath(found.fileName)
    files[path] = found.text
    const name = /^\/node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(path)?.[1]

    if (name && !packages.has(name)) {
      packages.add(name)
      const root = found.fileName.slice(
        0,
        found.fileName.length - (path.length - `/node_modules/${name}`.length),
      )
      // The manifest says where a package keeps its types.
      files[`/node_modules/${name}/package.json`] = await readFile(
        join(root, 'package.json'),
        'utf8',
      )
    }
  }

  return Response.json(files)
}
