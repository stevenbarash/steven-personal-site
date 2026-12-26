import { BikeCliArtifact } from './BikeCliArtifact';
import { ProjectArchitectureArtifact } from './ProjectArchitectureArtifact';
import { getProjectArchitecture } from './projectArchitectures';

type ProjectArtifactVariant = 'preview' | 'detail';

export function ProjectArtifact({ slug, variant }: { slug: string; variant: ProjectArtifactVariant }) {
  const architecture = getProjectArchitecture(slug);
  if (!architecture) return null;

  return (
    <div data-project-artifact={slug} data-project-artifact-variant={variant}>
      <ProjectArchitectureArtifact key={slug} architecture={architecture} preview={variant === 'preview'} />
      {slug === 'bike-cli' && variant === 'detail' && <BikeCliArtifact />}
    </div>
  );
}
