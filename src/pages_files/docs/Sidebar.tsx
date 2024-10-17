import { Block, Stack, Text } from 'baselift'
import React from 'react'
import { useTheme } from '../../theme/ThemeContext'

export const Sidebar = () => {
  const { theme } = useTheme()

  return (
    <Block
      css={{
        blockSize: '100%',
        overflowY: 'auto',
      }}
    >
      <Stack direction="block" gap={theme.space.md}>
        {docLinks.map(a => (
          <Stack direction="block" gap={theme.space.sm}>
            <Text
              css={{
                fontSize: theme.fontSizes.lg,
                fontWeight: 'bold',
              }}
            >
              {a[0]}
            </Text>
            <Stack direction="block" gap={theme.space.xs}>
              {a[1].map(b => (
                <Text>{b}</Text>
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Block>
  )
}

const docLinks: [string, string[]][] = [
  ['Getting Started', ['Overview', 'Installation', 'Quick Start']],
  [
    'Guides',
    [
      'Basic Types',
      'Union Types',
      'Literal Types',
      'Array Types',
      'Tuple Types',
      'Object Types',
      'User-defined Types',
      'Composition',
      'Assertion',
    ],
  ],
  [
    'API Reference',
    [
      // Main API
      'assertThat',
      'is',
      'isArrayOf',
      'isLiterally',
      'parserFor',

      // Types
      'Guard',
      'GuardType',

      // Convenience guards
      'isBigint',
      'isBigintOrNull',
      'isBigintOrUndefined',
      'isBoolean',
      'isBooleanOrNull',
      'isBooleanOrUndefined',
      'isFunction',
      'isFunctionOrNull',
      'isFunctionOrUndefined',
      'isNull',
      'isNullOrUndefined',
      'isNumber',
      'isNumberOrNull',
      'isNumberOrUndefined',
      'isString',
      'isStringOrNull',
      'isStringOrUndefined',
      'isSymbol',
      'isSymbolOrNull',
      'isSymbolOrUndefined',
      'isUndefined',
    ],
  ],
]
