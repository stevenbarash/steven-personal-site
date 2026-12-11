'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { Grid, Text } from '@once-ui-system/core';
import { PhotoViewer, photoViewerIndexFromUrl } from '@once-ui-system/core/components/PhotoViewer';
import type { PhotoItem } from '@/types';
import styles from '@/app/photos/photos.module.css';
import { PhotoDetails } from './PhotoDetails';

const photoSizes = '(max-width: 768px) calc(100vw - 32px), (max-width: 1008px) calc(50vw - 36px), 468px';

export function PhotoMedia({ photos }: { photos: PhotoItem[] }) {
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const [initialIndex, setInitialIndex] = useState(-1);
  const items = useMemo(() => photos.map(({ src, alt, title, width, height, location, camera }) => ({
    src, alt, title, width, height,
    caption: [location, camera].filter(value => value && value !== 'Unknown').join(' · '),
  })), [photos]);
  const origin = useCallback((index: number) => triggers.current[index], []);
  const close = useCallback(() => setInitialIndex(-1), []);
  const open = initialIndex >= 0;

  useEffect(() => {
    if (open) return; // The viewer handles Back and slide changes while mounted.
    const readPhoto = () => setInitialIndex(photoViewerIndexFromUrl(items));
    readPhoto();
    window.addEventListener('popstate', readPhoto);
    return () => window.removeEventListener('popstate', readPhoto);
  }, [items, open]);

  // Once UI portals the viewer to body, outside the portfolio theme boundary.
  useLayoutEffect(() => {
    if (!open) return;
    const site = triggers.current[initialIndex]?.closest<HTMLElement>('.portfolio-site');
    if (!site) return;
    const body = document.body;
    const attributes = site.getAttributeNames().filter(name => name.startsWith('data-'));
    const previous = attributes.map(name => body.getAttribute(name));
    body.classList.add('photo-viewer-host');
    attributes.forEach(name => body.setAttribute(name, site.getAttribute(name)!));
    return () => {
      body.classList.remove('photo-viewer-host');
      attributes.forEach((name, i) => {
        const value = previous[i];
        if (value === null) body.removeAttribute(name);
        else body.setAttribute(name, value);
      });
    };
  }, [initialIndex, open]);

  return (
    <>
      <Grid masonry as="section" columns={2} s={{ columns: 1 }} gap="24" aria-label="Photographs" data-photo-gallery>
        {photos.map((photo, index) => (
          <figure className={styles.photo} key={photo.id}>
            <button
              ref={node => { triggers.current[index] = node; }}
              type="button"
              className={styles.media}
              aria-label={`Enlarge ${photo.title}`}
              aria-haspopup="dialog"
              onClick={() => setInitialIndex(index)}
            >
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                sizes={photoSizes} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} />
            </button>
            <figcaption className={styles.caption}>
              <Text as="p" variant="body-default-m" onBackground="neutral-strong">{photo.title}</Text>
              <PhotoDetails photo={photo} />
            </figcaption>
          </figure>
        ))}
      </Grid>
      {open && <PhotoViewer items={items} defaultIndex={initialIndex} getOrigin={origin} scrollToOrigin deepLink="photo" onClose={close} />}
    </>
  );
}
