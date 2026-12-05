import { VideoPlayer } from '@rayscale/frontier'

export default function Demo() {
  return (
    <VideoPlayer
      artist="Blender Foundation"
      artwork="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=20"
      playbackRates={[0.5, 1, 1.5, 2]}
      poster="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=40"
      seekSeconds={15}
      src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
      title="Tears of Steel"
    />
  )
}
