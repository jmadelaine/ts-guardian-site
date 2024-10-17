import React from 'react'
import { Seo } from '../shared/components/Seo'
import { useI18n } from '../i18n/I18nContext'
import { TopBlurb } from '../pages_files/home/TopBlurb'
import { Principles } from '../pages_files/home/Principles'
import { LiveExample } from '../pages_files/home/LiveExample'

import * as tg from 'ts-guardian'
if (window) window.tg = tg

const HomePage = () => {
  const { t } = useI18n({ t9nNamespace: 'home' })

  return (
    <>
      <Seo title={t('seo.title')} pathname={t('seo.pathname')} description={t('seo.description')} />
      <TopBlurb />
      <LiveExample />
      <Principles />
    </>
  )
}

export default HomePage
