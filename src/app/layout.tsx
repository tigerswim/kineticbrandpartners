// app/layout.tsx
import type { Metadata } from 'next'
import Script from 'next/script'
import { Besley, Lato } from 'next/font/google'

const besley = Besley({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display-var',
  weight: ['600'],
})

const lato = Lato({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-text-var',
  weight: ['400', '700'],
})

// Used for a single <em>, so it loads on demand instead of being preloaded.
const latoItalic = Lato({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-text-italic-var',
  weight: ['400'],
  style: ['italic'],
  preload: false,
})

const siteUrl = 'https://kineticbrandpartners.com'

export const metadata: Metadata = {
  title: 'Kinetic Brand Partners | Brand & Product Marketing Strategy | Atlanta, GA',
  description: 'Kinetic Brand Partners helps small and mid-tier consumer brands sharpen positioning, build product marketing, and apply AI where it earns its keep. Led by Dan Hoeller. Atlanta-based.',
  keywords: ['brand strategy consultant', 'product marketing consultant', 'positioning and messaging', 'go-to-market strategy', 'marketing consultant Atlanta', 'AI enablement for marketing', 'consumer brand marketing', 'B2B2C marketing strategy'],
  authors: [{ name: 'Dan Hoeller' }],
  creator: 'Dan Hoeller',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Kinetic Brand Partners',
    title: 'Kinetic Brand Partners | Brand & Product Marketing Strategy',
    description: 'Brand positioning, product marketing, messaging systems, and AI enablement for small and mid-tier consumer brands. Led by Dan Hoeller.',
    images: [
      {
        url: '/images/DJH-CGPT-Sketch.png',
        width: 300,
        height: 400,
        alt: 'Dan Hoeller - Principal, Kinetic Brand Partners',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kinetic Brand Partners | Brand & Product Marketing Strategy',
    description: 'Brand positioning, product marketing, messaging systems, and AI enablement for small and mid-tier consumer brands.',
    images: ['/images/DJH-CGPT-Sketch.png'],
  },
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
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Dan Hoeller',
      jobTitle: 'VP, Product Marketing',
      description: 'Brand and product marketing leader. Principal of Kinetic Brand Partners and VP, Product Marketing at Ashley Furniture Industries.',
      url: siteUrl,
      image: `${siteUrl}/images/DJH-CGPT-Sketch.png`,
      sameAs: [
        'https://linkedin.com/in/danhoeller',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Ashley Furniture Industries',
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'University of Virginia Darden School of Business',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Clemson University',
        },
      ],
      knowsAbout: [
        'Brand Strategy',
        'Product Marketing',
        'Positioning and Messaging',
        'Go-to-Market Strategy',
        'Consumer Insights',
        'AI Enablement for Marketing',
        'Marketing Leadership',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Kinetic Brand Partners',
      url: siteUrl,
      logo: `${siteUrl}/logos/kinetic-brand-partners.png`,
      founder: {
        '@id': `${siteUrl}/#person`,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Atlanta',
        addressRegion: 'GA',
        addressCountry: 'US',
      },
      areaServed: 'United States',
      serviceType: ['Brand Strategy & Positioning', 'Product Marketing & Go-to-Market', 'Messaging & Content Systems', 'AI Enablement'],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Kinetic Brand Partners',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${besley.variable} ${lato.variable} ${latoItalic.variable}`}>
      <head>
        {/* Viewport and performance meta tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />

        {/* Resource hints for external services */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <Script id="gtm-head" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W556XZSB');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning={true}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W556XZSB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  )
}