import '@/css/tailwind.css'

import { ThemeProvider } from 'next-themes'
import { DefaultSeo } from 'next-seo'
import Head from 'next/head'

import { SEO } from '@/common/components/seo/SEO'

import Page from '@/components/Page'

export default function App({ Component, pageProps, router }) {
  return (
    <ThemeProvider attribute="class">
      <Head>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
      </Head>
      <DefaultSeo {...SEO} />

      <Page>
        <Component {...pageProps} key={router.route} />
      </Page>
    </ThemeProvider>
  )
}
