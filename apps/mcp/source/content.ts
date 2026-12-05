export interface Guideline {
  id: string
  title: string
  body: string
}

export interface Page {
  path: string
  title: string
  description: string
  body: string
}

export interface Component extends Page {
  name: string
  group: string
  demos: { [name: string]: string }
}

export interface Icon {
  component: string
  name: string
  description: string
  keywords: string[]
}

/** One prop a component declares itself. */
export interface Prop {
  name: string
  type: string
  required: boolean
  description: string
  /** The strings it takes, when it takes only those. */
  values?: string[]
}

export interface ApiPart {
  props: Prop[]
  /** Where in `nativeSets` the names of the props it takes from elsewhere are. */
  native: number
}

export interface ApiComponent extends Partial<ApiPart> {
  parts?: { [name: string]: ApiPart }
  /** The methods of a function, such as `toast`. */
  methods?: string[]
}

export interface Api {
  exports: string[]
  components: { [name: string]: ApiComponent }
  nativeSets: string[][]
}

/** What one version changed, or what is not released yet. */
export interface Release {
  version: string
  notes: string[]
}

/** A piece of a product, built with the components. */
export interface Block {
  title: string
  description: string
  code: string
}

export interface Content {
  guidelines: Guideline[]
  pages: Page[]
  components: Component[]
  icons: Icon[]
  /** The token stylesheets of the package, which a theme is checked against. */
  tokens: string
  /** The version of the package this content describes. */
  version: string
  /** Newest first. */
  changes: Release[]
  blocks: Block[]
  api: Api
}
