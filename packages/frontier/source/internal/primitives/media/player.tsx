import { createPlayer } from '@videojs/react'
import { type usePlayer, videoFeatures, type VideoPlayer } from '@videojs/react/video'

const player = createPlayer({ features: videoFeatures })

// One store for both players: what only a video offers stays unavailable on audio. The types
// are named through the video preset so that the declarations can be emitted.
export const MediaProvider: typeof VideoPlayer = player.Player

export const useMediaStore: typeof usePlayer = player.usePlayer
