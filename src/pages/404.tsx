import React from 'react'
import { Seo } from '../shared/components/Seo'
import { useI18n } from '../i18n/I18nContext'

const NotFoundPage = () => {
  const { t } = useI18n({
    t9nNamespace: 'notFound',
  })

  return (
    <>
      <Seo
        title={t('notFound:seo.title')}
        description={t('notFound:seo.description')}
        pathname={t('notFound:seo.pathname')}
      />
      {'Woops'}
    </>
  )
}

export default NotFoundPage
