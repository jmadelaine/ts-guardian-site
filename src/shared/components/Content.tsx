import React, { FC } from 'react'
import { Flex } from 'baselift'
import { useTheme } from '../../theme/ThemeContext'

// This component wraps the content, such as paragraphs, images, etc...
// Does not include the heading of blog posts or home page

export const Content: FC = props => {
  const { theme } = useTheme()

  return (
    <Flex
      css={{
        flexDirection: 'column',
        alignItems: 'center',
        width: `calc(100% - ${theme.space.md} * 2)`,
        maxWidth: '64rem',
        margin: theme.space('md', 'sm', 'lg'),
      }}
      {...props}
    />
  )
}
