import { Button, Flex, Stack } from 'baselift'
import { Link } from 'gatsby'
import React, { FC } from 'react'
import { useI18n } from '../../i18n/I18nContext'
import { MoonIcon, SunIcon } from '../../theme/icons'
import { useTheme } from '../../theme/ThemeContext'
import { Content } from './Content'

export const Header: FC = props => {
  const { t } = useI18n({ t9nNamespace: 'header' })
  const { theme, isDarkMode, setIsDarkMode } = useTheme()

  return (
    <header
      css={{
        position: 'fixed',
        top: 0,
        right: 0,
        left: 0,
        background: isDarkMode ? theme.colors.neutral[10] : theme.colors.neutral[0],
        borderBottom: `1px solid ${
          isDarkMode ? theme.colors.neutral[40] : theme.colors.neutral[30]
        }`,
        display: 'flex',
        justifyContent: 'center',
      }}
      {...props}
    >
      <Content
        css={{
          blockSize: '100%',
          margin: 0,
        }}
      >
        <Stack
          css={{
            blockSize: '100%',
          }}
          distribute="between"
        >
          <Link
            css={{
              padding: theme.space('0', 'md'),
              blockSize: '100%',
              fontSize: theme.fontSizes.xl,
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              color: theme.colors.neutral[100],
              display: 'flex',
              alignItems: 'center',
            }}
            to={'/'}
          >
            {t('app_name')}
          </Link>
          <Stack
            css={{
              blockSize: '100%',
            }}
            blockAlign="center"
          >
            <Button
              aria-pressed={isDarkMode ? 'true' : 'false'}
              aria-label="Toggle dark mode"
              onClick={() => setIsDarkMode(!isDarkMode)}
              css={{
                width: `calc(20px + ${theme.space.sm} * 2)`,
                height: `calc(20px + ${theme.space.sm} * 2)`,
                marginRight: theme.space.sm,
              }}
            >
              {isDarkMode === undefined ? null : isDarkMode ? (
                <MoonIcon
                  aria-hidden="true"
                  css={{
                    height: '20px',
                    width: '20px',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ) : (
                <SunIcon
                  aria-hidden="true"
                  css={{
                    height: '20px',
                    width: '20px',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              )}
            </Button>
            <Nav />
          </Stack>
        </Stack>
      </Content>
    </header>
  )
}

const Nav = () => {
  const { t } = useI18n({ t9nNamespace: 'header' })
  const { theme } = useTheme()

  const navLinks = [
    { label: t('nav_docs'), to: '/docs' },
    { label: t('nav_examples'), to: '/examples' },
  ]

  return (
    <Stack css={{ blockSize: '100%' }}>
      {navLinks.map(l => (
        <Link
          css={{
            padding: theme.space('0', 'md'),
            blockSize: '100%',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            color: theme.colors.neutral[100],
            display: 'flex',
            alignItems: 'center',
            fontWeight: 500,
          }}
          to={l.to}
        >
          {l.label}
        </Link>
      ))}
    </Stack>
  )
}
