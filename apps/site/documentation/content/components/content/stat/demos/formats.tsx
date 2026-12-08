import { Stat } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Stat>
        <Stat.Label>Ingresos</Stat.Label>
        <Stat.Value format={{ style: 'currency', currency: 'MXN' }} locale="es-MX" value={184200} />
        <Stat.Change format={{ style: 'percent' }} locale="es-MX" value={0.12} />
      </Stat>
      <Stat>
        <Stat.Label>Error rate</Stat.Label>
        <Stat.Value format={{ style: 'percent', maximumFractionDigits: 1 }} value={0.004} />
        <Stat.Change
          format={{ style: 'percent', maximumFractionDigits: 1 }}
          goodWhen="down"
          value={-0.002}
        />
      </Stat>
    </div>
  )
}
