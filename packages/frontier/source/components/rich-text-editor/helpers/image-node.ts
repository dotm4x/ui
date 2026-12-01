import {
  $applyNodeReplacement,
  DecoratorNode,
  type DOMConversionMap,
  type DOMExportOutput,
  type LexicalNode,
  type NodeKey,
  type SerializedLexicalNode,
  type Spread,
} from 'lexical'

import { isSafeImage } from './safe-url.js'

export type TSerializedImageNode = Spread<{ alt: string; src: string }, SerializedLexicalNode>

function createImage(src: string, alt: string): HTMLImageElement {
  const image = document.createElement('img')
  image.alt = alt

  // A document that was stored can hold any address, so it is checked as it is shown.
  if (isSafeImage(src)) {
    image.src = src
  }

  return image
}

/** A picture in the text. It is drawn as a plain `img`, and deleted as one character. */
export class ImageNode extends DecoratorNode<null> {
  public readonly source: string
  public readonly description: string

  public constructor(source = '', description = '', key?: NodeKey) {
    super(key)
    this.source = source
    this.description = description
  }

  public static override getType(): string {
    return 'image'
  }

  public static override clone(node: ImageNode): ImageNode {
    return new ImageNode(node.source, node.description, node.__key)
  }

  public static override importJSON(serialized: TSerializedImageNode): ImageNode {
    return $createImageNode(serialized.src, serialized.alt)
  }

  public static importDOM(): DOMConversionMap {
    return {
      img: () => ({
        priority: 0,
        conversion: (element) => {
          const src = element.getAttribute('src') ?? ''

          return src && isSafeImage(src)
            ? { node: $createImageNode(src, element.getAttribute('alt') ?? '') }
            : null
        },
      }),
    }
  }

  public override exportJSON(): TSerializedImageNode {
    return { ...super.exportJSON(), alt: this.description, src: this.source }
  }

  public override exportDOM(): DOMExportOutput {
    return { element: createImage(this.source, this.description) }
  }

  public override createDOM(): HTMLElement {
    const holder = document.createElement('span')
    holder.className = 'frontier-rich-text-editor__image'
    holder.append(createImage(this.source, this.description))

    return holder
  }

  public override updateDOM(): false {
    return false
  }

  public override decorate(): null {
    return null
  }

  public override getTextContent(): string {
    return this.description
  }

  public getSrc(): string {
    return this.getLatest().source
  }

  public getAlt(): string {
    return this.getLatest().description
  }
}

export function $createImageNode(src: string, alt: string): ImageNode {
  return $applyNodeReplacement(new ImageNode(src, alt))
}

export function $isImageNode(node: LexicalNode | null | undefined): node is ImageNode {
  return node instanceof ImageNode
}
