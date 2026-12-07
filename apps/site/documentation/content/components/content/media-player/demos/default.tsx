import { AudioPlayer, Button, useMediaPlayer } from '@rayscale/frontier'

function Restart() {
  const seek = useMediaPlayer((state) => state.seek)

  return (
    <Button
      size="small"
      variant="ghost"
      onClick={() => {
        seek(0).catch(() => undefined)
      }}
    >
      Start over
    </Button>
  )
}

export default function Default() {
  return (
    <AudioPlayer.Root>
      <AudioPlayer.Media src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/audio.m4a" />
      <AudioPlayer.Controls>
        <AudioPlayer.PlayButton />
        <Restart />
      </AudioPlayer.Controls>
    </AudioPlayer.Root>
  )
}
