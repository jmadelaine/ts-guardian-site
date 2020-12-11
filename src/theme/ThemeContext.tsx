import React, {
  FC,
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  Dispatch,
  SetStateAction,
} from 'react'
import { Global } from '@emotion/react'
import { theme } from './theme'
import { buildTheme } from './themeBuilder'
import ColorGenerator from './ColorGenerator'

const cssReset = {
  '*, *::before, *::after': {
    boxSizing: 'inherit',
    margin: 0,
    padding: 0,
    border: 0,
    font: 'inherit',
    verticalAlign: 'baseline',
    outlineColor: 'inherit',
  },
  'strong, b': {
    fontWeight: 'bold',
  },
  'ol, ul': {
    listStyle: 'none',
  },
  'a[class], a[class]:visited, a[class]:hover': {
    textDecoration: 'none',
  },
  'a:not([class])': {
    color: 'inherit',
  },
  table: {
    borderCollapse: 'collapse',
    borderSpacing: 0,
  },
}

const baseStyle = {
  html: {
    fontSize: '1rem',
    lineHeight: 1.7,
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  },
  code: {
    fontFamily: "'Source Code Pro', Menlo, Monaco, Consolas, 'Courier New', monospace",
  },
}

const colorToShades = (color: string, colorName: string) => {
  const c = new ColorGenerator(color)
  const baseName = `--color-${colorName}-base`
  const contrastName = `--color-${colorName}-contrast`
  const shadeName = `--color-${colorName}-shade`
  const tintName = `--color-${colorName}-tint`
  return {
    [baseName]: c.hex,
    [contrastName]: c.contrast().hex,
    [shadeName]: c.shade().hex,
    [tintName]: c.tint().hex,
  }
}

const neutralToShades = (base: string, contrast: string) => {
  const b = new ColorGenerator(base)
  const neutral0 = `--color-neutral-0`
  const neutral10 = `--color-neutral-10`
  const neutral20 = `--color-neutral-20`
  const neutral30 = `--color-neutral-30`
  const neutral40 = `--color-neutral-40`
  const neutral50 = `--color-neutral-50`
  const neutral60 = `--color-neutral-60`
  const neutral70 = `--color-neutral-70`
  const neutral80 = `--color-neutral-80`
  const neutral90 = `--color-neutral-90`
  const neutral100 = `--color-neutral-100`
  return {
    [neutral0]: b.mix(contrast, 0).hex,
    [neutral10]: b.mix(contrast, 0.02).hex,
    [neutral20]: b.mix(contrast, 0.05).hex,
    [neutral30]: b.mix(contrast, 0.1).hex,
    [neutral40]: b.mix(contrast, 0.17).hex,
    [neutral50]: b.mix(contrast, 0.26).hex,
    [neutral60]: b.mix(contrast, 0.37).hex,
    [neutral70]: b.mix(contrast, 0.5).hex,
    [neutral80]: b.mix(contrast, 0.65).hex,
    [neutral90]: b.mix(contrast, 0.8).hex,
    [neutral100]: b.mix(contrast, 1).hex,
  }
}

const darkTheme = {
  ...colorToShades(theme.colors.dark.primary, 'primary'),
  ...colorToShades(theme.colors.dark.secondary, 'secondary'),
  ...neutralToShades(theme.colors.dark.neutral.base, theme.colors.dark.neutral.contrast),
}

const lightTheme = {
  ...colorToShades(theme.colors.light.primary, 'primary'),
  ...colorToShades(theme.colors.light.secondary, 'secondary'),
  ...neutralToShades(theme.colors.light.neutral.base, theme.colors.light.neutral.contrast),
}

const codeStyle = {
  "code[class*='language-'], pre[class*='language-']": {
    color: 'var(--pre-main)',
    textAlign: 'left',
    whiteSpace: 'pre',
    wordSpacing: 'normal',
    wordBreak: 'normal',
    wordWrap: 'normal',
    lineHeight: 1.5,
    MozTabSize: 2,
    OTabSize: 2,
    tabSize: 2,
    WebkitHyphens: 'none',
    MozHyphens: 'none',
    msHyphens: 'none',
    hyphens: 'none',
    transition: 'color 0.5s, background 0.5s',
  },
  pre: {
    overflow: 'auto',
  },

  // Code blocks
  "pre[class*='language-']": {
    background: 'var(--pre-background)',
    borderRadius: '8px',
    margin: '0.5rem 0',
    overflow: 'auto',
  },

  // Inline code
  ":not(pre) > code[class*='language-']": {
    borderRadius: '4px',
    backgroundColor: 'var(--code-background)',
    padding: '2px 4px',
    wordWrap: 'break-word',
    // whiteSpace: '-moz-pre-wrap',
    whiteSpace: 'pre-wrap',
  },

  '.token.comment': {
    color: 'var(--pre-comment)',
  },
  '.token.punctuation': {
    color: 'var(--pre-punctuation)',
  },
  '.token.number': {
    color: 'var(--pre-number)',
  },
  '.token.string': {
    color: 'var(--pre-string)',
  },
  '.token.char': {
    color: 'var(--pre-string)',
  },
  '.token.operator': {
    color: 'var(--pre-operator)',
  },
  '.token.keyword': {
    color: 'var(--pre-keyword)',
  },
  '.token.class-name': {
    color: 'var(--pre-class)',
  },
  '.token.function': {
    color: 'var(--pre-function)',
  },
  // '.token::selection': {
  //   background: theme.colors.dark.neutral.white,
  // },
}

interface IThemeContext {
  theme: ReturnType<typeof buildTheme>
  isDarkMode?: boolean
  setIsDarkMode: Dispatch<SetStateAction<boolean | undefined>>
}

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions
export const ThemeContext = createContext<IThemeContext>({} as IThemeContext)

export const useTheme = () => useContext(ThemeContext)

export const ThemeProvider: FC = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>()

  useEffect(() => {
    if (window !== undefined && isDarkMode !== undefined) {
      const w = window as any
      w.__setPreferredTheme(isDarkMode ? 'dark' : 'light')
    }
  }, [isDarkMode])

  useEffect(() => {
    if (window !== undefined) {
      const w = window as any
      setIsDarkMode(w.__theme === 'dark')
      w.__onThemeChange = () => {
        setIsDarkMode(w.__theme === 'dark')
      }
    }
  }, [])

  return (
    <ThemeContext.Provider
      value={{
        theme: useMemo(() => buildTheme(theme), []),
        isDarkMode,
        setIsDarkMode,
      }}
    >
      <Global styles={cssReset} />
      <Global styles={baseStyle} />
      <Global
        styles={{
          'body.light': lightTheme,
          'body.dark': darkTheme,
        }}
      />
      <Global styles={codeStyle} />
      {children}
    </ThemeContext.Provider>
  )
}
