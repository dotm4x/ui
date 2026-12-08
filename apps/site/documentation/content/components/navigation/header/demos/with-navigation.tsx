import { Button, Header, NavigationMenu } from '@dotm4x/ui'

// The preview centers what it holds, so the header needs a frame as wide as the preview.
const frame = {
  width: '100%',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function WithNavigation() {
  return (
    <div style={frame}>
      <Header>
        <strong>Acme</strong>
        <Header.NavigationMenu label="Main">
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#" active>
                Home
              </NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#">Products</NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#">Pricing</NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </Header.NavigationMenu>
        <Button>Get started</Button>
      </Header>
    </div>
  )
}
