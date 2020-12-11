import React from 'react'

export { wrapRootElement, wrapPageElement } from './gatsby-browser'

export const onRenderBody = ({ setPreBodyComponents }) => {
  setPreBodyComponents([
    <noscript>You need to enable JavaScript to run this site.</noscript>,
    <script
      dangerouslySetInnerHTML={{
        __html: `(() => {
  if (window !== undefined) {
    const themeKey = 'theme'
    const darkThemeValue = 'dark'
    const lightThemeValue = 'light'

    window.__onThemeChange = () => {}

    const setTheme = theme => {
      window.__theme = theme
      document.body.className = theme
      window.__onThemeChange(theme)
    }

    window.__setPreferredTheme = theme => {
      setTheme(theme)
      try {
        localStorage.setItem(themeKey, theme)
      } catch (err) {}
    }

    let preferredTheme
    try {
      preferredTheme = localStorage.getItem(themeKey)
    } catch (err) {}

    if (preferredTheme === darkThemeValue || preferredTheme === lightThemeValue) {
      setTheme(preferredTheme)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      window.__setPreferredTheme(darkThemeValue)
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      window.__setPreferredTheme(lightThemeValue)
    } else {
      const h = new Date().getHours()
      const isNight = h > 20 || h < 6
      if (isNight) {
        window.__setPreferredTheme(darkThemeValue)
      } else {
        window.__setPreferredTheme(lightThemeValue)
      }
    }
  }
})();
`,
      }}
    />,
  ])
}
