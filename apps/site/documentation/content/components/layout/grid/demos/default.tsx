import { Card, Grid } from '@dotm4x/ui'

export default function Default() {
  return (
    <Grid minItemWidth="10rem" style={{ inlineSize: '100%' }}>
      {['One', 'Two', 'Three'].map((title) => (
        <Card key={title}>
          <Card.Header>
            <Card.Title>{title}</Card.Title>
          </Card.Header>
        </Card>
      ))}
    </Grid>
  )
}
