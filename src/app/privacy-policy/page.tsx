import type { Metadata } from 'next';
import PrivacyPolicyClient from './PrivacyPolicyClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the Privacy Policy of Delhi Wally. Learn how we collect, use, safeguard, and retain your personal data when you visit truetaste.in or purchase our spices.',
  openGraph: {
    title: 'Privacy Policy | Delhi Wally',
    description:
      'Learn how Delhi Wally collects, uses, and protects your personal and transaction information when browsing our pure spice collection.',
    url: `${SITE_URL}/privacy-policy`,
    type: 'website',
    siteName: 'Delhi Wally',
  },
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
        name: 'Privacy Policy',
        item: `${SITE_URL}/privacy-policy`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PrivacyPolicyClient />
    </>
  );
}
