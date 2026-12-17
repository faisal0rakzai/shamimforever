import type { Metadata } from 'next'
import OrakzaiFoundationCommitment from '@/components/OrakzaiFoundationCommitment'

const siteUrl = 'https://www.shamimforever.com'
const pageUrl = `${siteUrl}/orakzai-foundation/`

export const metadata: Metadata = {
  title: { absolute: "Luxury with Purpose — Shamim Forever's Humanitarian Commitment" },
  description: "Discover Shamim Forever's commitment to allocate 40% of net profits toward Orakzai Foundation's humanitarian mission and community development initiatives.",
  keywords: ['Shamim Forever', 'Orakzai Foundation', '40% profit commitment', 'luxury with purpose', 'humanitarian development'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Shamim Forever & Orakzai Foundation | 40% Profit Commitment',
    description: "Discover Shamim Forever's commitment to allocate 40% of net profits toward Orakzai Foundation's humanitarian mission and community development initiatives.",
    url: pageUrl,
    siteName: 'Shamim Forever',
    type: 'website',
    images: [{ url: '/logo-sf.png', width: 512, height: 512, alt: 'Shamim Forever — Sovereign Luxury House' }],
  },
  twitter: { card: 'summary_large_image', title: 'Shamim Forever & Orakzai Foundation | 40% Profit Commitment', description: "Shamim Forever's 40% net-profit humanitarian commitment.", images: ['/logo-sf.png'] },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${pageUrl}#page`, url: pageUrl, name: metadata.title?.toString(), description: metadata.description, isPartOf: { '@id': `${siteUrl}/#website` }, about: [{ '@id': `${siteUrl}/#organization` }, { '@id': 'https://www.orakzai.org/#organization' }] },
    { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Shamim Forever', url: siteUrl, founder: { '@type': 'Person', name: 'Faisal Orakzai' }, description: 'A sovereign luxury house built around craftsmanship, identity, provenance and lasting value.' },
    { '@type': 'Organization', '@id': 'https://www.orakzai.org/#organization', name: 'Orakzai Foundation', url: 'https://www.orakzai.org/', description: 'An independent humanitarian and community development initiative focused on education, humanitarian assistance, opportunity and community development.' },
  ],
}

export default function OrakzaiFoundationPage() {
  return <><script id="orakzai-foundation-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><main><OrakzaiFoundationCommitment /></main></>
}
