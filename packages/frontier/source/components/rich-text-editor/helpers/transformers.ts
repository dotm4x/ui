import {
  $createHorizontalRuleNode,
  $isHorizontalRuleNode,
  HorizontalRuleNode,
} from '@lexical/extension'
import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
  CHECK_LIST,
  type ElementTransformer,
  type TextMatchTransformer,
  type Transformer,
  TRANSFORMERS,
} from '@lexical/markdown'
import {
  $createTableCellNode,
  $createTableNode,
  $createTableRowNode,
  $isTableCellNode,
  $isTableNode,
  $isTableRowNode,
  TableCellHeaderStates,
  TableCellNode,
  TableNode,
  TableRowNode,
} from '@lexical/table'

import { $createImageNode, $isImageNode, ImageNode } from './image-node.js'
import { isSafeImage } from './safe-url.js'

const horizontalRule: ElementTransformer = {
  dependencies: [HorizontalRuleNode],
  export: (node) => ($isHorizontalRuleNode(node) ? '---' : null),
  regExp: /^(?:---|\*\*\*|___)\s?$/,
  replace: (parent, _children, _match, importing) => {
    const rule = $createHorizontalRuleNode()

    // Typed on the last line, the rule goes above it, so there is somewhere to keep writing.
    if (importing || parent.getNextSibling()) {
      parent.replace(rule)
    } else {
      parent.insertBefore(rule)
    }

    rule.selectNext()
  },
  type: 'element',
}

const image: TextMatchTransformer = {
  dependencies: [ImageNode],
  export: (node) => ($isImageNode(node) ? `![${node.getAlt()}](${node.getSrc()})` : null),
  importRegExp: /!\[([^\]]*)\]\(([^()\s]+)\)/,
  regExp: /!\[([^\]]*)\]\(([^()\s]+)\)$/,
  replace: (text, match) => {
    const [, alt = '', src = ''] = match

    if (isSafeImage(src)) {
      text.replace($createImageNode(src, alt))
    }
  },
  trigger: ')',
  type: 'text-match',
}

const tableRow = /^\|(.+)\|\s?$/
const tableDivider = /^\|(?:\s*:?-+:?\s*\|)+\s?$/

/** The cells of a row of a Markdown table. A pipe written as `\|` stays in its cell. */
function splitRow(content: string): string[] {
  return content.split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll('\\|', '|'))
}

const table: ElementTransformer = {
  dependencies: [TableNode, TableRowNode, TableCellNode],
  export: (node) => {
    if (!$isTableNode(node)) {
      return null
    }

    return node
      .getChildren()
      .filter($isTableRowNode)
      .flatMap((row, index) => {
        const cells = row
          .getChildren()
          .filter($isTableCellNode)
          .map((cell) =>
            $convertToMarkdownString(transformers, cell)
              .replaceAll('|', '\\|')
              .replaceAll(/\n+/g, ' '),
          )
        const line = `| ${cells.join(' | ')} |`

        return index === 0 ? [line, `| ${cells.map(() => '---').join(' | ')} |`] : [line]
      })
      .join('\n')
  },
  regExp: tableRow,
  replace: (parent, _children, match) => {
    const [line = '', content = ''] = match
    const previous = parent.getPreviousSibling()

    if (tableDivider.test(line) && $isTableNode(previous)) {
      parent.remove()
      return
    }

    const row = $createTableRowNode()
    // The first row of a new table names its columns.
    const heading = $isTableNode(previous)
      ? TableCellHeaderStates.NO_STATUS
      : TableCellHeaderStates.ROW

    for (const text of splitRow(content)) {
      const cell = $createTableCellNode(heading)
      $convertFromMarkdownString(text, transformers, cell)
      row.append(cell)
    }

    if ($isTableNode(previous)) {
      previous.append(row)
      parent.remove()
    } else {
      const next = $createTableNode()
      next.append(row)
      parent.replace(next)
    }

    row.selectEnd()
  },
  type: 'element',
}

/** The Markdown the editor reads, writes, and turns into formatting as people type. */
export const transformers: Transformer[] = [
  table,
  horizontalRule,
  image,
  CHECK_LIST,
  ...TRANSFORMERS,
]
