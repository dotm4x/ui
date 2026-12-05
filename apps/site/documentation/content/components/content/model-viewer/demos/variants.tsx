import { ModelViewer, SegmentedControl } from '@rayscale/frontier'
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
      <SegmentedControl
        aria-label="Material"
        options={[
          { value: 'midnight', label: 'Midnight' },
          { value: 'beach', label: 'Beach' },
          { value: 'street', label: 'Street' },
        ]}
        value={variant}
        onValueChange={setVariant}
      />
    </div>
  )
}
