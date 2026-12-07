import { ModelViewer } from '@rayscale/frontier/model-viewer'

export default function Demo() {
  return (
    <ModelViewer
      autoRotate
      controls
      disableZoom
      alt="An astronaut seen from the side"
      cameraOrbit="60deg 80deg auto"
      exposure={0.8}
      shadowIntensity={1}
      src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
    />
  )
}
