import { readFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

import { compile, type CompileOptions } from '@mdx-js/mdx'
import rehypeSlug from 'rehype-slug'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'

import { remarkGuideline } from './guidelines.ts'
import { contentDirectory, guidelinesDirectory } from './pages.ts'
import type { DocumentationPage } from './types.ts'

/** Compiles Markdown or MDX to code that `runMdx` turns into a component. */
export async function compileMdx(source: string, options: CompileOptions = {}): Promise<string> {
  return String(await compile(source, { ...options, outputFormat: 'function-body' }))
}

/**
 * Compiles a page. A page of the content is MDX. A guideline is plain Markdown, so it is read as
 * Markdown and prepared to be a page.
 */
export async function compilePage(page: DocumentationPage): Promise<string> {
  const path = join(contentDirectory, page.file)
  const source = await readFile(path, 'utf8')
  const guideline = page.file.endsWith('.md')

  return compileMdx(source, {
    ...(guideline ? { format: 'md' as const } : {}),
    remarkPlugins: guideline
      ? [
          remarkGfm,
          [remarkGuideline, { file: relative(guidelinesDirectory, path).split(sep).join('/') }],
        ]
      : [remarkFrontmatter, remarkGfm],
    rehypePlugins: [rehypeSlug],
  })
}
