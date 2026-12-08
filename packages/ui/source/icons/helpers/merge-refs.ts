import type { Ref, RefCallback } from 'react'

/** One ref that fills both the ref a component keeps and the ref it was given. */
export function mergeRefs<TNode>(
  own: { current: TNode | null },
  given: Ref<TNode>,
): RefCallback<TNode> {
  return (node) => {
    own.current = node

    if (typeof given === 'function') {
      given(node)
    } else if (given) {
      given.current = node
    }
  }
}
