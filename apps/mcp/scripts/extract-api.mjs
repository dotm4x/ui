// The public API of the library as its types declare it, so what the server says about props
// never drifts from the code.
import { join } from 'node:path'

import ts from 'typescript'

const isPascal = (name) => /^[A-Z][a-z]/.test(name) || /^[A-Z]{2}[a-z]/.test(name)

export function extractApi(libraryRoot) {
  const source = join(libraryRoot, 'source')
  const config = ts.getParsedCommandLineOfConfigFile(
    join(libraryRoot, 'tsconfig.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
  )
  const entry = join(source, 'index.ts')
  const program = ts.createProgram([entry], config.options)
  const checker = program.getTypeChecker()
  const root = checker.getSymbolAtLocation(program.getSourceFile(entry))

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

  for (let symbol of checker.getExportsOfModule(root)) {
    const name = symbol.getName()
    exports.push(name)

    if (symbol.flags & ts.SymbolFlags.Alias) {
      symbol = checker.getAliasedSymbol(symbol)
    }

    const file = symbol.declarations?.[0]?.getSourceFile().fileName ?? ''

    if (!(symbol.flags & ts.SymbolFlags.Value) || !file.includes('/source/components/')) {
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
          parts[part] = described
        }
      }
    }

    const described = describe(type)

    if (described || Object.keys(parts).length > 0) {
      components[name] = { ...described, parts }
    }
  }

  return { exports: exports.sort(), components, nativeSets }
}
