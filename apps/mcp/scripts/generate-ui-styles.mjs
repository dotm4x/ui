import { existsSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as prettier from 'prettier'
import ts from 'typescript'

const mcpRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = resolve(mcpRoot, '../..')
const uiRoot = resolve(repoRoot, 'packages/ui')
const sourceRoot = resolve(uiRoot, 'source')
const outputPath = resolve(mcpRoot, 'source/ui-styles.generated.json')
const configPath = resolve(uiRoot, 'tsconfig.json')
const configFile = ts.readConfigFile(configPath, ts.sys.readFile)

if (configFile.error) {
  throw new Error(ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n'))
}

const config = ts.parseJsonConfigFileContent(configFile.config, ts.sys, uiRoot)
const program = ts.createProgram(config.fileNames, config.options)
const checker = program.getTypeChecker()
function isWithinSource(filePath) {
  const pathFromSource = relative(sourceRoot, filePath)

  return (
    !isAbsolute(pathFromSource) && pathFromSource !== '..' && !pathFromSource.startsWith(`..${sep}`)
  )
}

function resolveRelativeModule(specifier, containingFile) {
  const result = ts.resolveModuleName(specifier, containingFile, config.options, ts.sys)
    .resolvedModule?.resolvedFileName

  if (!result) {
    throw new Error(`Could not resolve ${specifier} from ${containingFile}`)
  }

  return result
}

function collectStyles(entryFilePath) {
  const styles = new Set()
  const visited = new Set()

  function visit(filePath) {
    if (visited.has(filePath) || !isWithinSource(filePath)) {
      return
    }

    visited.add(filePath)
    const sourceFile = program.getSourceFile(filePath)

    if (!sourceFile) {
      throw new Error(`Could not load UI source module: ${filePath}`)
    }

    for (const statement of sourceFile.statements) {
      if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
        const specifier = statement.moduleSpecifier.text

        if (specifier.endsWith('.css')) {
          const cssPath = resolve(dirname(filePath), specifier)

          if (!isWithinSource(cssPath) || !existsSync(cssPath)) {
            throw new Error(`Could not resolve UI stylesheet ${specifier} from ${filePath}`)
          }

          styles.add(relative(sourceRoot, cssPath).split(sep).join('/'))

          continue
        }

        if (statement.importClause?.isTypeOnly || !specifier.startsWith('.')) {
          continue
        }

        visit(resolveRelativeModule(specifier, filePath))

        continue
      }

      if (
        ts.isExportDeclaration(statement) &&
        statement.moduleSpecifier &&
        ts.isStringLiteral(statement.moduleSpecifier) &&
        !statement.isTypeOnly
      ) {
        const specifier = statement.moduleSpecifier.text

        if (specifier.startsWith('.')) {
          visit(resolveRelativeModule(specifier, filePath))
        }
      }
    }
  }

  visit(entryFilePath)

  return [...styles].sort()
}

function collectExportStyles(entryPath) {
  const entryFile = program.getSourceFile(entryPath)

  if (!entryFile) {
    throw new Error(`Could not load the UI entrypoint: ${entryPath}`)
  }

  const entrySymbol = checker.getSymbolAtLocation(entryFile)

  if (!entrySymbol) {
    throw new Error(`Could not resolve exports from the UI entrypoint: ${entryPath}`)
  }

  const exportStyles = Object.create(null)

  for (const exportedSymbol of checker.getExportsOfModule(entrySymbol)) {
    const symbol =
      exportedSymbol.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exportedSymbol)
        : exportedSymbol

    if (!(symbol.flags & ts.SymbolFlags.Value)) {
      continue
    }

    const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0]

    if (!declaration) {
      throw new Error(`Could not find the declaration for UI export ${exportedSymbol.getName()}`)
    }

    const sourceFilePath = declaration.getSourceFile().fileName

    if (!isWithinSource(sourceFilePath)) {
      continue
    }

    exportStyles[exportedSymbol.getName()] = collectStyles(sourceFilePath)
  }

  return Object.fromEntries(
    Object.entries(exportStyles).sort(([left], [right]) => {
      if (left < right) {
        return -1
      }

      if (left > right) {
        return 1
      }

      return 0
    }),
  )
}

const uiComponentStyles = collectExportStyles(resolve(sourceRoot, 'components/index.ts'))
const uiIconStyles = collectExportStyles(resolve(sourceRoot, 'icons/index.ts'))
const uiStylePaths = [
  ...new Set([...Object.values(uiComponentStyles), ...Object.values(uiIconStyles)].flat()),
].sort()
const generatedJson = JSON.stringify({ uiComponentStyles, uiIconStyles, uiStylePaths }, null, 2)
const prettierOptions = (await prettier.resolveConfig(outputPath)) ?? {}
const formattedJson = await prettier.format(generatedJson, {
  ...prettierOptions,
  parser: 'json',
})

writeFileSync(outputPath, formattedJson)
console.log(
  `Generated styles for ${Object.keys(uiComponentStyles).length} components and ${Object.keys(uiIconStyles).length} icons`,
)
