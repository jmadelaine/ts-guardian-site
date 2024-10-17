# API

## Core

### `assertThat`

Use the assertThat function to throw an error if a value does not match a guard:

```ts
import { is, assertThat } from 'ts-guardian'

const value = getSomeUnknownValue()

// Throws an error if type of value is not 'string'
// Error message: Type of 'value' does not match type guard 'Guard<string>'.
assertThat(value, is('string'))

// Otherwise, type of value is 'string'
value.toUpperCase()
```

Optionally, define a custom error message by passing a string as the third argument:

```ts
import { is } from 'ts-guardian'

assertThat(value, is('string'), 'Value is not a string!')
```

### `is`

Use the `is` function to create type guards.

`is` takes a single argument used to define the guard type. This can either be a string for [Basic Types](), an array of guards for [Tuple Types](), an object of guards for [Object Types](), or another guard.

It returns a [`Guard`](##guard).

```ts
import { is } from 'ts-guardian'

// Basic types
const isString = is('string') // guard for 'string'

// Tuple types
is([isString, isString]) // guard for '[string, string]'

// Object types
is({ text: isString }) // guard for '{ text: string; }'

// Other guards
is(isString) // guard for 'string'
```

Union types can be created using the returned guard's [`or`, `orArrayOf`, `orLiterally`, and `orInstanceOf` methods](#Guard). Intersection types can be created using the returned guard's [`and` method](#Guard)

### `isArrayOf`

Use the `isArrayOf` function to create array type guards.

`isArrayOf` has the same signature as [`is`](#is), the difference being that the guard is typed for an array.

```ts
import { isArrayOf } from 'ts-guardian'

isArrayOf('string') // guard for 'string[]'
```

### `isLiterally`

Use the `isLiterally` function to create type guards for literal values.

`isLiterally` takes a single argument used to define the guard type. This can either be a string, number, or boolean.

It returns a [`Guard`](##guard) for the literal value of the passed argument.

```ts
import { isLiterally } from 'ts-guardian'

isLiterally('cool') // guard for '"cool"'
isLiterally(5) // guard for '5'
isLiterally(true) // guard for 'true'
```

### `isInstanceOf`

Use the `isInstanceOf` function to create type guards for class instances.

`isInstanceOf` takes a single argument used to define the guard type. This must be a class constructor object.

It returns a [`Guard`](##guard) for an instance of the class passed as an argument.

```ts
import { isInstanceOf } from 'ts-guardian'

isInstanceOf(Date) // guard for 'Date'
```

### `parserFor`

Use the `parserFor` function to type values as user-defined types.

`parserFor` takes a type guard as an argument, and returns a function you can use to parse values into user-defined types.

The returned parser function takes any value, and if it matches the supplied type guard, will return the value typed as the specified user-defined type. If the value does not match, the parser function returns `undefined`.

```ts
import { parserFor, is, isString } from 'ts-guardian'

type Book = {
  title: string
  author: string
}

const isBook = is({
  title: isString,
  author: isString,
})

const parseBook = parserFor<Book>(isBook)

const value = getUnknownValue()

const book = parseBook(value)

if (book === undefined) {
  // value does not match `isBook` type guard
} else {
  // value matches `isBook` and is typed as 'Book'
}
```

## Types

### `Guard`

The `Guard` type defines a type guard. A guard is a function that takes a single argument of any type.

A guard return `true` if the argument matches the guard's type, and `false` if not. If a guard returns `true` for a specific variable, that variable will be typed with the guard's type from that point onwards.

Create guards using [`is`](#is), [`isLiterally`](#isLiterally), or [`isArray`](#isArray).

```ts
import { is } from 'ts-guardian'

const value = getUnknownValue() // we don't know the type of value

const isString = is('string') // guard for 'string'

if (isString(value)) {
  // value is typed as 'string'
  console.log(value.toUpperCase())
}
```

A `Guard` also has `or`, `orArrayOf`, and `orLiterally` methods, which can be used to create a guard for a union type. These methods have the same signatures as their `is` counterparts.

```ts
import { is, isArray, isLiterally } from 'ts-guardian'

is('string').or('number') // guard for 'string | number'
is('string').orArrayOf('number') // guard for 'string | number[]'
is('string').orLiterally(5) // guard for 'string | 5'

isArrayOf('string').or('number') // guard for 'string[] | number'
isArrayOf('string').orArrayOf('number') // guard for 'string[] | number[]'
isArrayOf('string').orLiterally(5) // guard for 'string[] | 5'

isLiterally('cool').or('number') // guard for '"cool" | number'
isLiterally('cool').orArrayOf('number') // guard for '"cool" | number[]'
isLiterally('cool').orLiterally(5) // guard for '"cool" | 5'
```

### `GuardType`

Use `GuardType` to extract the type of a guard.

```ts
import { is, GuardType } from 'ts-guardian'

// Basic types
const isStringOrNumber = is('string').or('number') // guard for 'string | number'

type StringOrNumber = GuardType<typeof isStringOrNumber> // type 'string | number'
```

## Convenience functions

There are a bunch of simple guards you'll tend to use frequently. ts-guardian exports these as convenience guards to make things easier:

### `isBoolean`

A guard for the type `boolean`. Equivalent to `is('boolean')`.

### `isBooleanOrNull`

A guard for the type `boolean | null`. Equivalent to `is('boolean').or('null')`.

### `isBooleanOrUndefined`

A guard for the type `boolean | undefined`. Equivalent to `is('boolean').or('undefined')`.

### `isBigint`

A guard for the type `bigint`. Equivalent to `is('bigint')`.

### `isBigintOrNull`

A guard for the type `bigint | null`. Equivalent to `is('bigint').or('null')`.

### `isBigintOrUndefined`

A guard for the type `bigint | undefined`. Equivalent to `is('bigint').or('undefined')`.

### `isFunction`

A guard for the type `Function`. Equivalent to `is('function')`.

### `isFunctionOrNull`

A guard for the type `Function | null`. Equivalent to `is('function').or('null')`.

### `isFunctionOrUndefined`

A guard for the type `Function | undefined`. Equivalent to `is('function').or('undefined')`.

### `isNull`

A guard for the type `null`. Equivalent to `is('null')`.

### `isNullOrUndefined`

A guard for the type `null | undefined`. Equivalent to `is('null').or('undefined')`.

### `isNumber`

A guard for the type `number`. Equivalent to `is('number')`.

### `isNumberOrNull`

A guard for the type `number | null` . Equivalent to `is('number').or('null')`.

### `isNumberOrUndefined`

A guard for the type `number | undefined`. Equivalent to `is('number').or('undefined')`.

### `isString`

A guard for the type `string`. Equivalent to `is('string')`.

### `isStringOrNull`

A guard for the type `string | null`. Equivalent to `is('string').or('null')`.

### `isStringOrUndefined`

A guard for the type `string | undefined`. Equivalent to `is('string').or('undefined')`.

### `isSymbol`

A guard for the type `symbol`. Equivalent to `is('symbol')`.

### `isSymbolOrNull`

A guard for the type `symbol | null`. Equivalent to `is('symbol').or('null')`.

### `isSymbolOrUndefined`

A guard for the type `symbol | undefined`. Equivalent to `is('symbol').or('undefined')`.

### `isUndefined`

A guard for the type `undefined`. Equivalent to `is('undefined')`.
