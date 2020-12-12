import React, { FC } from 'react'
import { Flex } from 'baselift'
import { useTheme } from '../../theme/ThemeContext'
import { Header } from './Header'

export const Layout: FC = ({ children, ...other }) => {
  const { theme, isDarkMode } = useTheme()

  const headerBlockSize = '4rem'

  return (
    <Flex
      css={{
        minHeight: '100vh',
        minWidth: '320px',
        flexDirection: 'column',
        color: theme.colors.neutral[100],
        background: isDarkMode ? theme.colors.neutral[10] : theme.colors.neutral[0],
      }}
    >
      <Header
        css={{
          zIndex: 2,
          blockSize: headerBlockSize,
        }}
      />
      <main
        css={{
          zIndex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          inlineSize: '100%',
          blockSize: '100%',
          paddingBlockStart: headerBlockSize,
        }}
        {...other}
      >
        {children}
      </main>
    </Flex>
  )
}
