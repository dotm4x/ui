import { SegmentedControl } from '@rayscale/frontier'
import { ModelViewer } from '@rayscale/frontier/model-viewer'
import { useState } from 'react'

export default function Demo() {
  const [variant, setVariant] = useState('midnight')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <ModelViewer
        expandOnClick
        alt="A shoe"
        materialVariant={variant}
        src="https://modelviewer.dev/shared-assets/models/glTF-Sample-Assets/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb"
        onMaterialVariantChange={setVariant}
      />
      <SegmentedControl aria-label="Material" value={variant} onValueChange={setVariant}>
        <SegmentedControl.Item value="midnight">Midnight</SegmentedControl.Item>
        <SegmentedControl.Item value="beach">Beach</SegmentedControl.Item>
        <SegmentedControl.Item value="street">Street</SegmentedControl.Item>
      </SegmentedControl>
    </div>
  )
}
