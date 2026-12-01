import { AudioPlayer } from '@rayscale/frontier'

const episode = 'https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/audio.m4a'

export default function Playlist() {
  return (
    <AudioPlayer
      tracks={[
        { src: episode, title: 'Opening' },
        { src: `${episode}?track=2`, title: 'The bridge' },
      ]}
      variant="bar"
    />
  )
}
