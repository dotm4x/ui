import {
  Badge,
  Button,
  ColorSwatch,
  Heading,
  Paragraph,
  Search,
  SegmentedControl,
  ShoppingCart,
} from '@dotm4x/ui'
import type { ReactElement } from 'react'

const products = [
  ['Trail runner', 'Graphite', 110, 'New', ['#2f2f2f', '#8a8f98', '#1e3a8a']],
  ['Day walker', 'Sand', 98, '', ['#d6c3a5', '#6b7f5e']],
  ['Harbor slip on', 'Navy', 105, 'Best seller', ['#1f2a44', '#e7e5e4', '#b45309']],
  ['Ridge boot', 'Moss', 160, '', ['#4d5d43', '#3f3f46']],
  ['City low', 'Chalk', 120, '', ['#f5f5f4', '#111827']],
  ['Studio knit', 'Clay', 95, 'Low stock', ['#c2714f', '#a8a29e']],
] as const

export function Store(): ReactElement {
  return (
    <div className="screen screen-store">
      <Paragraph className="screen-notice">Free shipping on orders over $100</Paragraph>
      <header className="screen-bar">
        <strong className="screen-brand">fieldwork</strong>
        <SegmentedControl aria-label="Department" defaultValue="all" size="small">
          {[
            { label: 'Shop all', value: 'all' },
            { label: 'Men', value: 'men' },
            { label: 'Women', value: 'women' },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
        <div className="screen-row">
          <Button aria-label="Search" size="icon-small" variant="ghost">
            <Search />
          </Button>
          <Button aria-label="Cart" size="icon-small" variant="ghost">
            <ShoppingCart />
          </Button>
        </div>
      </header>
      <div className="screen-hero">
        <Heading>Everyday shoes</Heading>
        <Paragraph>Light, breathable, and ready for wherever the day goes.</Paragraph>
        <Button>Shop the collection</Button>
      </div>
      <div className="screen-bar">
        <span className="screen-muted">{products.length} products</span>
        <Button size="small" variant="outline">
          Featured
        </Button>
      </div>
      <ul className="screen-products">
        {products.map(([name, color, price, tag, swatches]) => (
          <li key={name}>
            <div className="screen-photo" style={{ color: swatches[0] }}>
              {tag && <Badge variant="secondary">{tag}</Badge>}
              <span aria-hidden="true" />
            </div>
            <strong>{name}</strong>
            <span className="screen-muted">{color}</span>
            <div className="screen-bar">
              <span>${price}</span>
              <Button size="small" variant="ghost">
                Quick add
              </Button>
            </div>
            <div className="screen-row">
              {swatches.map((swatch) => (
                <ColorSwatch key={swatch} color={swatch} label={swatch} size="small" />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
