import { Check, CopyButton, Link } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 'var(--m4x-spacing-3)' }}>
      <CopyButton
        copiedIcon={<Check aria-hidden="true" />}
        icon={<Link aria-hidden="true" />}
        label="Copy link"
        size="large"
        timeout={4000}
        value="https://ui.dotm4x.com"
      />
      <CopyButton disabled label="Copy" value="" />
    </div>
  )
}
