import { Blueprint } from '@dotm4x/ui'

export default function Parts() {
  return (
    <Blueprint width={6} height={6} aria-label="A wheel with a quarter marked">
      <Blueprint.Shape x={0} y={0} width={6} height={6} radius={3} guides points />
      <Blueprint.Shape x={2} y={2} width={2} height={2} radius={1} ink="ghost" />
      <Blueprint.Sector x={3} y={3} radius={3} from={0} to={90} />
      <Blueprint.Line from={[3, 3]} to={[5.1, 0.9]} ink="accent" />
      <Blueprint.Cross at={[3, 3]} />
      <Blueprint.Path
        points={[
          [1, 4],
          [2, 5],
          [3, 4.5],
        ]}
        ink="ghost"
      />
      <Blueprint.Layer shown>
        <Blueprint.Shape x={4} y={4} width={1} height={1} hatched />
      </Blueprint.Layer>
      <Blueprint.Label at={[3, 6.75]}>r = 3u</Blueprint.Label>
      <Blueprint.Dimension from={[0, -0.75]} to={[6, -0.75]} />
    </Blueprint>
  )
}
