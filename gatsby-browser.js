import React from 'react'
import { ThemeProvider } from './src/theme/ThemeContext'
import { I18nProvider } from './src/i18n/I18nContext'
import './src/i18n/i18nInstance'
import { Layout } from './src/shared/components/Layout'

const _importFont = fontUrl => {
  const link = document.createElement('link')
  link.setAttribute('rel', 'stylesheet')
  link.setAttribute('href', fontUrl)
  document.head.appendChild(link)
}

export function onClientEntry() {
  _importFont('https://fonts.googleapis.com/css?family=Inter:300,400,500,700&display=swap')
  _importFont('https://fonts.googleapis.com/css?family=Source+Code+Pro:400,700&display=swap')
}

// Providers render here
export const wrapRootElement = ({ element }) => (
  <ThemeProvider>
    <I18nProvider>{element}</I18nProvider>
  </ThemeProvider>
)

// Rendering Layout here prevents remounting of header and footer between page loads
export const wrapPageElement = ({ element }) => <Layout>{element}</Layout>
