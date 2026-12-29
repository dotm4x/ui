import type { ReactElement } from 'react'

import { Pencil, Trash } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { messages } from '../messages.js'
import type { KanbanCard, KanbanColumn, KanbanProps } from '../types.js'

interface KanbanCardContentProps {
  card: KanbanCard
  column: KanbanColumn
  disabled: boolean
  onEditCard: KanbanProps['onEditCard']
  onRemoveCard: KanbanProps['onRemoveCard']
}

/** What a card shows when the board has no `renderCard`. */
export function KanbanCardContent({
  card,
  column,
  disabled,
  onEditCard,
  onRemoveCard,
}: KanbanCardContentProps): ReactElement {
  const text = useMessages(messages)
  const hasActions = onEditCard !== undefined || onRemoveCard !== undefined

  return (
    <>
      <p className="m4x-kanban__card-title">{card.title}</p>
      {card.description ? <p className="m4x-kanban__card-description">{card.description}</p> : null}
      {hasActions ? (
        <div className="m4x-kanban__card-actions">
          {onEditCard ? (
            <Button
              aria-label={text.edit(card.title)}
              className="m4x-kanban__icon-button"
              disabled={disabled}
              onClick={() => {
                onEditCard(card, column)
              }}
              size="small"
              variant="ghost"
            >
              <Pencil aria-hidden="true" />
            </Button>
          ) : null}
          {onRemoveCard ? (
            <Button
              aria-label={text.remove(card.title)}
              className="m4x-kanban__icon-button"
              disabled={disabled}
              onClick={() => {
                onRemoveCard(card, column)
              }}
              size="small"
              variant="ghost"
            >
              <Trash aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </>
  )
}
