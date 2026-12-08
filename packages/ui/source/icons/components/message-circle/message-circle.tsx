import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.5 19.8 3 21l1.2-4.5a9 9 0 1 1 3.3 3.3z' }]]

/**
 * Represents a chat message or a conversation.
 */
export const MessageCircle = createAnimatedIcon({ name: 'MessageCircle', iconNode, ...ownMotion })
