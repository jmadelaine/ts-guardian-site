import React, { FC } from 'react'
import { Link } from 'gatsby'
import { Content } from '../../shared/components/Content'
import { useI18n } from '../../i18n/I18nContext'
import { useTheme } from '../../theme/ThemeContext'
import { Block, Flex, Stack, Text } from 'baselift'
import { Trans } from 'react-i18next'
import { GuardBackgroundText } from './GuardBackground'

export const TopBlurb = () => {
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
    <a href={to} target="_blank" css={style} {...props} />
  ) : (
    <Link css={style} to={to} {...props} />
  )
}
