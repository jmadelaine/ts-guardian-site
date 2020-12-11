import React, { FC } from 'react'
import { Flex } from 'baselift'
import { useTheme } from '../../theme/ThemeContext'

export const Layout: FC = ({ children, ...other }) => {
  const { theme } = useTheme()

  return (
    <Flex
      css={{
        minHeight: '100vh',
        minWidth: '320px',
        flexDirection: 'column',
        color: theme.colors.neutral[100],
        background: theme.colors.neutral[10],
      }}
    >
      <main
        css={{
          zIndex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          inlineSize: '100%',
          blockSize: '100%',
        }}
        {...other}
      >
        <div aria-hidden="true" tabIndex={-1} id="main-content" />
        {children}
      </main>
    </Flex>
  )
}
