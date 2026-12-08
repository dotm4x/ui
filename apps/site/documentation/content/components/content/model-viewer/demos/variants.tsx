import { SegmentedControl } from '@dotm4x/ui'
import { ModelViewer } from '@dotm4x/ui/model-viewer'
import { useState } from 'react'

export default function Demo() {
  const [variant, setVariant] = useState('midnight')

  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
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
