import React, { FC } from 'react'
import { Text } from 'baselift'
import { useTheme } from '../../theme/ThemeContext'

export const PageTitle: FC<{ id?: string }> = ({ children, ...other }) => {
  const theme = useTheme()

  return (
    <Text
      element="h1"
      // css={bp({
      //   fontSize: [theme.fontSizes[6], theme.fontSizes[7]],
      //   marginBottom: [theme.space('m'), theme.space('l')],
      // })}
      {...other}
    >
      {children}
    </Text>
  )
}
