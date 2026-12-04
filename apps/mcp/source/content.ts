export interface TGuideline {
  id: string
  title: string
  body: string
}

export interface TPage {
  path: string
  title: string
  description: string
  body: string
}

export interface TComponent extends TPage {
  name: string
  group: string
  demos: { [name: string]: string }
}

export interface TIcon {
  component: string
  name: string
  description: string
  keywords: string[]
}

/** One prop a component declares itself. */
export interface TProp {
  name: string
  type: string
  required: boolean
  description: string
  /** The strings it takes, when it takes only those. */
  values?: string[]
}

export interface TApiPart {
  props: TProp[]
  /** Where in `nativeSets` the names of the props it takes from elsewhere are. */
  native: number
}

export interface TApiComponent extends Partial<TApiPart> {
  parts?: { [name: string]: TApiPart }
  /** The methods of a function, such as `toast`. */
  methods?: string[]
}

export interface TApi {
  exports: string[]
  components: { [name: string]: TApiComponent }
  nativeSets: string[][]
}

/** What one version changed, or what is not released yet. */
export interface TRelease {
  version: string
  notes: string[]
}

/** A piece of a product, built with the components. */
export interface TBlock {
  title: string
  description: string
  code: string
}

export interface TContent {
  guidelines: TGuideline[]
  pages: TPage[]
  components: TComponent[]
  icons: TIcon[]
  /** The token stylesheets of the package, which a theme is checked against. */
  tokens: string
  /** The version of the package this content describes. */
  version: string
  /** Newest first. */
  changes: TRelease[]
  blocks: TBlock[]
  api: TApi
}
