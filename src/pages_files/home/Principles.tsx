import React from 'react'
import { Content } from '../../shared/components/Content'
import { useTheme } from '../../theme/ThemeContext'
import { Block, Flex, Stack, Text } from 'baselift'

export const Principles = () => {
  const { theme, isDarkMode } = useTheme()

  return (
    <Flex
      css={{
        inlineSize: '100%',
        justifyContent: 'center',
        background: isDarkMode ? theme.colors.neutral[20] : theme.colors.neutral[10],
        borderTop: `1px solid ${isDarkMode ? theme.colors.neutral[40] : theme.colors.neutral[30]}`,
        borderBottom: `1px solid ${
          isDarkMode ? theme.colors.neutral[40] : theme.colors.neutral[30]
        }`,
      }}
    >
      <Content>
        <Block
          css={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: theme.space.lg,
            padding: theme.space('xl', 'lg'),
          }}
        >
          <Stack direction="block" gap={theme.space.md}>
            <Text
              element="h2"
              css={{
                fontSize: theme.fontSizes.lg,
                fontWeight: 'bold',
              }}
            >
              {'Clear and concise'}
            </Text>
            <Text>
              {
                "Type definitions can be complex. TS Guardian's syntax is minimal, declarative, and human-readable."
              }
            </Text>
          </Stack>
          <Stack direction="block" gap={theme.space.md}>
            <Text
              element="h2"
              css={{
                fontSize: theme.fontSizes.lg,
                fontWeight: 'bold',
              }}
            >
              {'Composable'}
            </Text>
            <Text>
              {
                "TS Guardian's use of currying means type guards are extensible, and can be composed from other type guards."
              }
            </Text>
          </Stack>
          <Stack direction="block" gap={theme.space.md}>
            <Text
              element="h2"
              css={{
                fontSize: theme.fontSizes.lg,
                fontWeight: 'bold',
              }}
            >
              {'Reliable'}
            </Text>
            <Text>
              {
                'TS Guardian auto-generates types from type guard definitions. No type assertions or unsafe type predicates.'
              }
            </Text>
          </Stack>
        </Block>
      </Content>
    </Flex>
  )
}
