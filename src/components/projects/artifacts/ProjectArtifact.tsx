import { galleryPhotos } from '@/content/photography';
import { LocalizrDiagram } from './LocalizrDiagram';
import { PultRemote } from './PultRemote';

export function ProjectArtifact({ slug, variant }: { slug: string; variant: 'preview' | 'detail' }) {
  if (slug !== 'localizr' && slug !== 'pult') return null;
  const preview = variant === 'preview';

  return (
    <div data-project-artifact={slug} data-project-artifact-variant={variant}>
      {slug === 'localizr' ? <LocalizrDiagram preview={preview} /> : (
        <PultRemote preview={preview} photos={galleryPhotos.slice(0, 6).map(({ src, alt }) => ({ src, alt }))} />
      )}
    </div>
  );
}
