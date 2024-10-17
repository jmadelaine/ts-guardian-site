import React, { FC } from 'react'
import { Seo } from '../../shared/components/Seo'
import { PageProps } from 'gatsby'
import { Content } from '../../shared/components/Content'
import { useI18n } from '../../i18n/I18nContext'
import { Sidebar } from '../../pages_files/docs/Sidebar'

const DocsPage: FC<PageProps> = () => {
  const { t } = useI18n({ t9nNamespace: 'docs' })
  return (
    <>
      <Seo title={t('seo.title')} pathname={t('seo.pathname')} description={t('seo.description')} />
      <Content>
        <Sidebar />
      </Content>
    </>
  )
}

export default DocsPage
