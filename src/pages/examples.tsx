import React, { FC } from 'react'
import { Seo } from '../shared/components/Seo'
import { PageProps } from 'gatsby'
import { Content } from '../shared/components/Content'
import { useI18n } from '../i18n/I18nContext'
import { Text } from 'baselift'

const ExamplesPage: FC<PageProps> = () => {
  const { t } = useI18n({ t9nNamespace: 'examples' })
  return (
    <>
      <Seo title={t('seo.title')} pathname={t('seo.pathname')} description={t('seo.description')} />
      <Content>
        <Text>{t('title')}</Text>
      </Content>
    </>
  )
}

export default ExamplesPage
