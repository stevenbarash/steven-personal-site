import type { Metadata } from 'next';
import { Button, Heading, Text } from '@once-ui-system/core';
import { NextAdapterProvider } from '@once-ui-system/core/next';
import { PortfolioLayout } from '@/components/layout/PortfolioLayout';
import { PhotoMedia } from '@/components/photos/PhotoMedia';
import { createPageMetadata, siteConfig } from '@/constants/site';
import { archivePhotos, featuredPhotos, photographyContent } from '@/content/photography';
import styles from './photos.module.css';

const description = 'Photography by Steven Barash, with street, travel, and everyday scenes.';
const galleryPhotos = [...featuredPhotos, ...archivePhotos];

export const metadata: Metadata = createPageMetadata('/photos', 'Photography', description);

export default function PhotosPage() {
  return (
    <PortfolioLayout activeHref="/photos">
      <div className={`portfolio-shell ${styles.page}`}>
        <header className={styles.header}>
          <div className={styles.intro}>
            <Heading as="h1" variant="display-strong-s" className={styles.title}>Photography</Heading>
            <Text as="p" variant="body-default-l" onBackground="neutral-weak">
              {photographyContent.introduction}
            </Text>
          </div>
          <Button href={siteConfig.instagramUrl} variant="secondary" size="l" target="_blank" rel="noopener noreferrer">
            Instagram
          </Button>
        </header>

        <NextAdapterProvider>
          <PhotoMedia photos={galleryPhotos} />
        </NextAdapterProvider>
      </div>
    </PortfolioLayout>
  );
}
