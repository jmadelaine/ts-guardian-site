import React, { useEffect, useState } from 'react'
import { Content } from '../../shared/components/Content'
import { useI18n } from '../../i18n/I18nContext'
import { useTheme } from '../../theme/ThemeContext'
import { Block, Flex, Stack, Text, TextArea, TextInput } from 'baselift'

export const LiveExample = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })
  const { theme, isDarkMode } = useTheme()

  const [inputText, setInputText] = useState(`'Hello, World.'`)
  const [guardText, setGuardText] = useState(`tg.is('string')`)
  const [isMatch, setIsMatch] = useState(true)

  useEffect(() => {
    try {
      setIsMatch(Function(`return ${guardText}(${inputText})`)())
    } catch (err) {
      setIsMatch(false)
      console.log(err)
    }
  }, [inputText, guardText])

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
        <Text element="h2" css={{ fontSize: theme.fontSizes.xl, fontWeight: 'bold' }}>
          {t('live_example_title')}
        </Text>
        <Stack
          css={{
            gap: theme.space.lg,
            padding: theme.space.lg,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <TextArea
            css={{
              flex: 1,
              resize: 'none',
              background: theme.colors.neutral[0],
              borderRadius: '0.5rem',
              padding: theme.space.md,
              fontFamily: 'monospace',
            }}
            value={inputText}
            onChange={e => setInputText(e.currentTarget.value)}
            rows={4}
            spellCheck={false}
          />
          <Block
            css={{
              blockSize: '4rem',
              inlineSize: '4rem',
              borderRadius: '100%',
              backgroundColor: isMatch ? theme.colors.primary.base : 'transparent',
              borderWidth: '0.5rem',
              borderColor: isMatch ? theme.colors.primary.base : 'red',
              borderStyle: 'solid',
            }}
          />
          <TextArea
            css={{
              flex: 1,
              resize: 'none',
              background: theme.colors.neutral[0],
              borderRadius: '0.5rem',
              padding: theme.space.md,
              fontFamily: 'monospace',
            }}
            value={guardText}
            onChange={e => setGuardText(e.currentTarget.value)}
            rows={4}
            spellCheck={false}
          />
        </Stack>
      </Content>
    </Flex>
  )
}
