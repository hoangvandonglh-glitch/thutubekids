import Script from 'next/script';
import { Baloo_2, Nunito } from 'next/font/google';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo';
import './globals.css';

// The site is verified through public/google9018ad2318338bf8.html. That file name is
// not a meta-tag token, so ignore it if it ends up in the environment variable.
const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const GSC_VERIFICATION = /^google[0-9a-f]+$/.test(GSC_TOKEN || '') ? null : GSC_TOKEN;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-CFB5MEL4DM';
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-1471689577428401';

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' });
const baloo = Baloo_2({ subsets: ['latin'], variable: '--font-baloo', display: 'swap' });

const TITLE = 'Kids Songs, Nursery Rhymes & Learning Videos';
const DESCRIPTION =
  'Nursery rhymes, learning songs, stories and cartoons from well-known children’s channels, with activity ideas for parents. No sign-up and no comments.';

export const viewport = {
  themeColor: '#7C3AED',
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${TITLE} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
  icons: {
    icon: [
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: 'Thetubekids.com',
      description: DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${nunito.variable} ${baloo.variable}`}>
      <head>
        <link rel="preconnect" href="https://img.youtube.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body>
        {/* The audience is children, so ad requests are tagged as child-directed
            and personalised ads are switched off before the ad script loads. */}
        {ADSENSE_ID && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: '(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;',
              }}
            />
            <Script
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
              crossOrigin="anonymous"
              strategy="afterInteractive"
              data-tag-for-child-directed-treatment="1"
            />
          </>
        )}

        {/* Page statistics only: Google signals and ad personalisation are off. */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
                });
              `}
            </Script>
          </>
        )}

        {children}
      </body>
    </html>
  );
}
