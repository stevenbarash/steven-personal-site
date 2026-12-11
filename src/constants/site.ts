import type { Metadata } from 'next';

export const siteConfig = {
  personName: 'Steven Barash',
  siteName: 'Steven Barash',
  canonicalOrigin: 'https://barash.me',
  emailDisplay: 'steven@barash.me',
  xHandle: '@stevenbarash',
  xUrl: 'https://x.com/stevenbarash',
  linkedinUrl: 'https://www.linkedin.com/in/stevenbarash',
  githubUrl: 'https://github.com/stevenbarash',
  instagramUrl: 'https://www.instagram.com/steven.photography',
} as const;

// Next replaces nested metadata on child routes, including the root share image.
export function createPageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | ${siteConfig.siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteConfig.siteName,
      url: path,
      title: socialTitle,
      description,
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      creator: siteConfig.xHandle,
      site: siteConfig.xHandle,
    },
  };
}
