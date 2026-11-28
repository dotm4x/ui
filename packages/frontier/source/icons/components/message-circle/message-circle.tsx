import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['path', { d: 'M7.5 19.8 3 21l1.2-4.5a9 9 0 1 1 3.3 3.3z' }]]

/**
 * Represents a chat message or a conversation.
 */
export const MessageCircle = createIcon({ name: 'MessageCircle', iconNode })
