import { Card, Split } from '@dotm4x/ui'

export default function SideEnd() {
  return (
    <Split side="end" sideWidth="10rem" style={{ inlineSize: '100%' }}>
      <Card>
        <Card.Header>
          <Card.Title>The page</Card.Title>
        </Card.Header>
      </Card>
      <Card>
        <Card.Header>
          <Card.Title>Details</Card.Title>
        </Card.Header>
      </Card>
    </Split>
  )
}
