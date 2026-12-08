type OptionalKeys<TProps extends object> = {
  [TKey in keyof TProps]-?: undefined extends TProps[TKey] ? TKey : never
}[keyof TProps]

type Defined<TProps extends object> = {
  [TKey in OptionalKeys<TProps>]?: Exclude<TProps[TKey], undefined>
} & {
  [TKey in Exclude<keyof TProps, OptionalKeys<TProps>>]: TProps[TKey]
}

/** Drops properties whose value is `undefined`, so they can be spread into an exact optional prop type. */
export function omitUndefined<TProps extends object>(props: TProps): Defined<TProps> {
  return Object.fromEntries(
    Object.entries(props).filter(([, value]) => value !== undefined),
  ) as Defined<TProps>
}
