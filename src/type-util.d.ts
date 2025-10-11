type ConstEnum<T extends Record<string, string | number>> = T[keyof T]

type UpperSnakeCaseToUpperCamelCase<T extends string> = LowerSnakeCaseToUpperCamelCase<Lowercase<FilterSuffixUpperEnumText<T>>>

type FilterSuffixUpperEnumText<T extends string> = T extends `${infer A}_ENUM`
  ? A
  : T

type LowerSnakeCaseToUpperCamelCase<T extends string> = T extends `${infer A}_${infer B}${infer C}`
  ? LowerSnakeCaseToUpperCamelCase<`${A}${Uppercase<B>}${C}`>
  : T extends `${infer A}${infer B}`
    ? `${Uppercase<A>}${B}`
    : T

type RecordEnum<T extends Record<string, Record<string, any>>> = {
  [K in keyof T as UpperSnakeCaseToUpperCamelCase<K>]: ConstEnum<T[K]>
}