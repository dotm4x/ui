import type { FC } from 'react'

import { HoverCardContent } from './parts/content.js'
import { HoverCardRoot, HoverCardTrigger } from './parts/root.js'
import type { HoverCardProps } from './types.js'

import '../../internal/styles/floating-surface.css'
import './hover-card.css'

export type {
  HoverCardAlign,
  HoverCardContentProps,
  HoverCardProps,
  HoverCardSide,
  HoverCardTriggerProps,
} from './types.js'

export interface HoverCardComponent extends FC<HoverCardProps> {
  /** The element that opens the card when it is hovered or focused. */
  Trigger: typeof HoverCardTrigger
  /** The card shown beside the trigger. People can move the pointer into it. */
  Content: typeof HoverCardContent
}

/**
 * Shows extra information about an element in a card that opens when the pointer enters it or it
 * gets keyboard focus. The card stays open while the pointer is over it. Compose it with
 * `HoverCard.Trigger` and `HoverCard.Content`.
 */
export const HoverCard: HoverCardComponent = Object.assign(HoverCardRoot, {
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
})
