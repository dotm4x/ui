// The public API of the library as its types declare it, so what the server says about props
// never drifts from the code.
import { join } from 'node:path'

import ts from 'typescript'

const isPascal = (name) => /^[A-Z]+[a-z]/.test(name)

/** With `locations`, each prop also says where it is declared, for tools that edit the sources. */
export function extractApi(libraryRoot, { locations = false } = {}) {
  const source = join(libraryRoot, 'source')
  const config = ts.getParsedCommandLineOfConfigFile(
    join(libraryRoot, 'tsconfig.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
  )
  // The package entry, and the components kept out of it for their optional dependencies.
  const entries = ['index.ts', 'components/content/model-viewer/index.ts'].map((file) =>
    join(source, file),
  )
  const program = ts.createProgram(entries, config.options)
  const checker = program.getTypeChecker()
  const roots = entries.map((entry) => checker.getSymbolAtLocation(program.getSourceFile(entry)))

  // Props that come from React, the DOM, or another library: only their names matter, and most
  // components share the same long list of them.
  const nativeSets = []
  const setIds = new Map()
  const intern = (names) => {
    const sorted = [...names].sort()
    const key = sorted.join()

    if (!setIds.has(key)) {
      setIds.set(key, nativeSets.push(sorted) - 1)
    }

    return setIds.get(key)
  }

  const own = (symbol) =>
    symbol.declarations?.some((declaration) =>
      declaration.getSourceFile().fileName.startsWith(source),
    )

  function literalValues(type) {
    const parts = (type.isUnion() ? type.types : [type]).filter(
      (part) => !(part.flags & ts.TypeFlags.Undefined),
    )

    return parts.length > 0 && parts.every((part) => part.isStringLiteral())
      ? parts.map((part) => part.value)
      : undefined
  }

  function describe(type) {
    const signature = type.getCallSignatures()[0]
    const parameter = signature?.getParameters()[0]

    if (!parameter) {
      return undefined
    }

    const props = checker.getTypeOfSymbol(parameter)
    const variants = props.isUnion() ? props.types : [props]
    const mine = new Map()
    const native = new Set()

    for (const variant of variants) {
      for (const property of checker.getPropertiesOfType(checker.getApparentType(variant))) {
        const name = property.getName()

        if (!own(property)) {
          native.add(name)
          continue
        }

        const propertyType = checker.getNonNullableType(checker.getTypeOfSymbol(property))
        const found = mine.get(name) ?? {
          name,
          type: checker.typeToString(propertyType).slice(0, 160),
          required: !(property.flags & ts.SymbolFlags.Optional),
          description: ts.displayPartsToString(property.getDocumentationComment(checker)),
        }
        const values = literalValues(propertyType)
        const declared = (property.declarations ?? []).filter((declaration) =>
          declaration.getSourceFile().fileName.startsWith(source),
        )

        // The type as its author wrote it, which reads better than what it expands to.
        found.written ??= declared
          .find((declaration) => declaration.type)
          ?.type.getText()
          .replaceAll(/\/\*\*[\s\S]*?\*\//g, '')
          .replaceAll(/\s+/g, ' ')
          .replace(/ \| undefined$/, '')

        // `Native['rows']` says less than what it stands for.
        if (found.written?.includes("['")) {
          found.written = found.type
        }

        found.fallback ??= ts
          .getJSDocTags(declared[0] ?? property.valueDeclaration ?? {})
          .find((tag) => tag.tagName.text === 'default')
          ?.comment?.toString()

        if (locations) {
          found.at = declared.map((declaration) => ({
            file: declaration.getSourceFile().fileName,
            start: declaration.getStart(),
          }))
        }

        if (values) {
          found.values = [...new Set([...(found.values ?? []), ...values])]
        }

        mine.set(name, found)
      }
    }

    return { props: [...mine.values()], native: intern(native) }
  }

  const exports = []
  const components = {}
  // The fields of the data types, for the pages that show one in place.
  const types = {}

  for (let symbol of roots.flatMap((root) => checker.getExportsOfModule(root))) {
    const name = symbol.getName()
    exports.push(name)

    if (symbol.flags & ts.SymbolFlags.Alias) {
      symbol = checker.getAliasedSymbol(symbol)
    }

    const file = symbol.declarations?.[0]?.getSourceFile().fileName ?? ''

    if (symbol.flags & ts.SymbolFlags.Interface && !name.endsWith('Props')) {
      types[name] = checker
        .getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol))
        .map((field) => ({
          name: field.getName(),
          type: checker.typeToString(checker.getTypeOfSymbol(field)).slice(0, 160),
          description: ts.displayPartsToString(field.getDocumentationComment(checker)),
        }))
    }

    if (
      !(symbol.flags & ts.SymbolFlags.Value) ||
      !/\/source\/components\/(?!internal\/)/.test(file)
    ) {
      continue
    }

    const type = checker.getTypeOfSymbol(symbol)
    const members = checker.getPropertiesOfType(type)

    if (!isPascal(name)) {
      // A function with methods, such as `toast`.
      if (type.getCallSignatures().length > 0 && members.length > 0) {
        components[name] = { methods: members.map((member) => member.getName()) }
      }

      continue
    }

    const parts = {}

    for (const member of members) {
      const part = member.getName()

      if (isPascal(part) && own(member)) {
        const described = describe(checker.getTypeOfSymbol(member))

        if (described) {
          const experimental = member
            .getJsDocTags(checker)
            .some((tag) => tag.name === 'experimental')
          parts[part] = experimental ? { ...described, experimental } : described
        }
      }
    }

    const described = describe(type)

    if (described || Object.keys(parts).length > 0) {
      components[name] = { ...described, parts }
    }
  }

  return { exports: exports.sort(), components, types, nativeSets }
}
