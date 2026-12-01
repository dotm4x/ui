import { VideoPlayer } from '@rayscale/frontier'

export default function Default() {
  return (
    <VideoPlayer
      crossOrigin="anonymous"
      poster="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=20"
      src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
      title="Tears of Steel"
    >
      <track
        default
        kind="metadata"
        label="thumbnails"
        src="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/storyboard.vtt"
      />
    </VideoPlayer>
  )
}
