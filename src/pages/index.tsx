import React, { FC } from 'react'
import { Seo } from '../shared/components/Seo'
import { PageProps } from 'gatsby'
import { Content } from '../shared/components/Content'
import { useI18n } from '../i18n/I18nContext'
import { useTheme } from '../theme/ThemeContext'
import { Button, Text } from 'baselift'

const HomePage: FC<PageProps> = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })
  const { setIsDarkMode } = useTheme()

  return (
    <>
      <Seo
        title={t('home:seo.title')}
        pathname={t('home:seo.pathname')}
        description={t('home:seo.description')}
      />
      <Content>
        <Text>{t('title')}</Text>
        <Button onClick={() => setIsDarkMode(p => !p)}>{'dark switcher'}</Button>
      </Content>
    </>
  )
}

export default HomePage
