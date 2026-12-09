'use client'

import { useState } from 'react'

import type { IconControls, IconPlayer } from '../types.js'

function createIconControls(): IconControls {
  const players = new Set<IconPlayer>()

  return {
    play: async () => {
      await Promise.all([...players].map((player) => player.play()))
    },
    stop: () => {
      players.forEach((player) => {
        player.stop()
      })
    },
    connect: (player) => {
      players.add(player)

      return () => {
        players.delete(player)
      }
    },
  }
}

/**
 * Controls that play icons from code: give them to one or more animated icons with the `controls`
 * prop, and call `play` when something happens.
 */
export function useIconAnimation(): IconControls {
  const [controls] = useState(createIconControls)

  return controls
}
