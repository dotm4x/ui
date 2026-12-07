import { Check, CopyButton, Link } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 'var(--frontier-spacing-3)' }}>
      <CopyButton
        copiedIcon={<Check aria-hidden="true" />}
        icon={<Link aria-hidden="true" />}
        label="Copy link"
        size="large"
        timeout={4000}
        value="https://rayscale.online"
      />
      <CopyButton disabled label="Copy" value="" />
    </div>
  )
}
