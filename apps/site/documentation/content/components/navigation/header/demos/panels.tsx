import { Header, NavigationMenu } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState<string | null>(null)

  return (
    <div style={{ width: '100%', minHeight: '14rem' }}>
      <Header>
        <strong>{value ?? 'Acme'}</strong>
        <Header.NavigationMenu
          closeDelay={200}
          compact={false}
          delay={100}
          label="Products"
          value={value}
          onValueChange={setValue}
        >
          <NavigationMenu.List>
            <NavigationMenu.Item value="Products">
              <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#">Analytics</NavigationMenu.Link>
                <NavigationMenu.Link href="#">Billing</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </Header.NavigationMenu>
      </Header>
    </div>
  )
}
