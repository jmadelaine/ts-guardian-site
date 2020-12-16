import React, { FC } from 'react'
import { Seo } from '../shared/components/Seo'
import { Link, PageProps } from 'gatsby'
import { Content } from '../shared/components/Content'
import { useI18n } from '../i18n/I18nContext'
import { useTheme } from '../theme/ThemeContext'
import { Block, Flex, Stack, Text } from 'baselift'
import { Trans } from 'react-i18next'
import { GuardBackgroundText } from '../pages_files/home/GuardBackground'

const HomePage: FC<PageProps> = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })

  return (
    <>
      <Seo title={t('seo.title')} pathname={t('seo.pathname')} description={t('seo.description')} />
      <TopBlurb />
      <Principles />
      <LiveExample />
    </>
  )
}

export default HomePage

const TopBlurb = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })
  const { theme } = useTheme()

  return (
    <Flex
      css={{
        inlineSize: '100%',
        justifyContent: 'center',
      }}
    >
      <GuardBackgroundText />
      <Content>
        <Block
          css={{
            paddingTop: theme.space.xl,
            inlineSize: '100%',
          }}
        >
          <Stack
            css={{
              padding: theme.space('xl', 'lg'),
            }}
            direction="block"
            gap={theme.space.md}
          >
            <Text
              element="h1"
              css={{
                fontSize: theme.fontSizes.xxl,
                lineHeight: theme.fontSizes.xxl,
                letterSpacing: '-0.0625rem',
                fontWeight: 'bold',
              }}
            >
              <Trans
                i18nKey="home:title"
                components={{
                  br: <br />,
                  highlight: (
                    <span
                      css={{
                        color: theme.colors.primary.base,
                      }}
                    />
                  ),
                }}
              />
            </Text>
            <Text
              css={{
                fontSize: theme.fontSizes.lg,
              }}
            >
              {t('subtitle')}
            </Text>
            <Stack gap={theme.space.md}>
              <ResponsiveButton isPrimary={true} to={'/docs'}>
                {t('get_started')}
              </ResponsiveButton>
              <ResponsiveButton to={'https://github.com/jmadelaine/ts-guardian'}>
                {t('github')}
              </ResponsiveButton>
            </Stack>
          </Stack>
        </Block>
      </Content>
    </Flex>
  )
}

// TODO: Make button responsive
const ResponsiveButton: FC<{ isPrimary?: boolean; to: string }> = ({ to, isPrimary, ...props }) => {
  const { theme, isDarkMode } = useTheme()

  const style = {
    backgroundColor: isPrimary
      ? theme.colors.primary.base
      : isDarkMode
      ? theme.colors.neutral[30]
      : theme.colors.neutral[20],
    color: isPrimary
      ? theme.colors.primary.contrast
      : isDarkMode
      ? theme.colors.primary.base
      : theme.colors.neutral[100],
    borderRadius: '0.375rem',
    padding: theme.space('md', 'lg'),
    fontWeight: 500,
    '&:hover': {
      backgroundColor: isPrimary
        ? theme.colors.primary.tint
        : isDarkMode
        ? theme.colors.neutral[40]
        : theme.colors.neutral[30],
    },
    '&:focus': {
      backgroundColor: isPrimary
        ? theme.colors.primary.tint
        : isDarkMode
        ? theme.colors.neutral[40]
        : theme.colors.neutral[30],
    },
    '&:active': {
      backgroundColor: isPrimary
        ? theme.colors.primary.shade
        : isDarkMode
        ? theme.colors.neutral[20]
        : theme.colors.neutral[10],
    },
  }

  const isExternalLink = to.includes('http')

  return isExternalLink ? (
    <a href={to} css={style} {...props} />
  ) : (
    <Link css={style} to={to} {...props} />
  )
}

const Principles = () => {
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

const LiveExample = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })
  const { theme } = useTheme()

  return (
    <Content>
      <Stack
        css={{
          paddingTop: theme.space.lg,
        }}
        direction="block"
        inlineAlign="center"
        gap={theme.space.lg}
      >
        <Text
          element="h2"
          css={{
            fontSize: theme.fontSizes.xl,
            fontWeight: 'bold',
          }}
        >
          {t('live_example_title')}
        </Text>
        <iframe
          src="https://codesandbox.io/s/ts-guardian-try-it-out-rj4yn?file=/index.ts&autoresize=1&fontsize=16&theme=dark"
          title="jonnymadelaine/ts-guardian"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
          css={{
            inlineSize: '100%',
            blockSize: '80vh',
            borderRadius: '0.5rem',
            position: 'relative',
            zIndex: 0,
          }}
        />
      </Stack>
    </Content>
  )
}
