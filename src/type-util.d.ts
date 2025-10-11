type TConstEnum<T extends Record<string, string | number>> = T[keyof T]

type TUpperSnakeCaseToUpperCamelCase<T extends string> = TLowerSnakeCaseToUpperCamelCase<Lowercase<TFilterSuffixUpperEnumText<T>>>

type TFilterSuffixUpperEnumText<T extends string> = T extends `${infer A}_ENUM`
  ? A
  : T

type TLowerSnakeCaseToUpperCamelCase<T extends string> = T extends `${infer A}_${infer B}${infer C}`
  ? TLowerSnakeCaseToUpperCamelCase<`${A}${Uppercase<B>}${C}`>
  : T extends `${infer A}${infer B}`
    ? `${Uppercase<A>}${B}`
    : T

type TRecordEnum<T extends Record<string, Record<string, any>>> = {
  [K in keyof T as TUpperSnakeCaseToUpperCamelCase<K>]: TConstEnum<T[K]>
}