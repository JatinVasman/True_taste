import type { Metadata } from 'next';
import TermsClient from './TermsClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the official Terms & Conditions for Delhi Wally. Understand user obligations, ordering conditions, intellectual property, pricing, and dispute jurisdiction.',
  openGraph: {
    title: 'Terms & Conditions | Delhi Wally',
    description:
      'Official terms and conditions for using the Delhi Wally website and ordering our premium Indian spices.',
    url: `${SITE_URL}/terms-and-conditions`,
    type: 'website',
    siteName: 'Delhi Wally',
  },
  alternates: {
    canonical: `${SITE_URL}/terms-and-conditions`,
  },
};

export default function TermsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Terms & Conditions',
        item: `${SITE_URL}/terms-and-conditions`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TermsClient />
    </>
  );
}
