import { BookOpen, Box, NavigationMenu, RefreshCw, Tag } from '@dotm4x/ui'

export default function Icons() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger icon={<Box />}>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#" icon={<BookOpen />} closeOnClick>
              <strong>Editor</strong>
              <span>Write and format your pages.</span>
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" icon={<RefreshCw />} closeOnClick>
              <strong>Sync</strong>
              <span>Keep every device up to date.</span>
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#" icon={<Tag />}>
            Pricing
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  )
}
