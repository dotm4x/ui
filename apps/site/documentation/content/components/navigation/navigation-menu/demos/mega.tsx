import { ComingSoonDrawing, NavigationMenu } from '@dotm4x/ui'

export default function Mega() {
  return (
    <NavigationMenu aria-label="Products">
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Columns>
              <NavigationMenu.Group>
                <NavigationMenu.GroupLabel>Write</NavigationMenu.GroupLabel>
                <NavigationMenu.Link href="#" description="Pages and notes" closeOnClick>
                  Editor
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#" description="Review together" closeOnClick>
                  Comments
                </NavigationMenu.Link>
              </NavigationMenu.Group>
              <NavigationMenu.Group>
                <NavigationMenu.GroupLabel>Run</NavigationMenu.GroupLabel>
                <NavigationMenu.Link href="#" description="Every device, up to date" closeOnClick>
                  Sync
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#" description="Who did what, and when" closeOnClick>
                  Audit log
                </NavigationMenu.Link>
              </NavigationMenu.Group>
            </NavigationMenu.Columns>
            <NavigationMenu.Aside>
              <NavigationMenu.Featured
                href="#"
                media={<ComingSoonDrawing animate={false} />}
                description="See what is next."
                action="Read the roadmap"
                closeOnClick
              >
                Roadmap
              </NavigationMenu.Featured>
            </NavigationMenu.Aside>
            <NavigationMenu.Footer>
              <NavigationMenu.Link href="#" closeOnClick>
                See all products
              </NavigationMenu.Link>
            </NavigationMenu.Footer>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  )
}
