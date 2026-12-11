import { PultProtocolArtifact } from '@/components/projects/PultProtocolArtifact';
import { BikeCliArtifact } from './BikeCliArtifact';
import { PersonalSiteArchitectureArtifact } from './PersonalSiteArchitectureArtifact';
import { ProjectArchitectureArtifact } from './ProjectArchitectureArtifact';
import { getProjectArchitecture, type ProjectArchitecture } from './projectArchitectures';
import { UptickFlowArtifact } from './UptickFlowArtifact';

type ProjectArtifactVariant = 'preview' | 'detail';

function ProjectPreview({ slug, architecture }: { slug: string; architecture: ProjectArchitecture }) {
  switch (slug) {
    case 'pult':
      return <PultProtocolArtifact className="pult-protocol-flow project-artifact-preview" />;
    case 'uptick':
      return <UptickFlowArtifact variant="preview" />;
    case 'bike-cli':
      return <BikeCliArtifact variant="preview" />;
    case 'personal-site':
      return <PersonalSiteArchitectureArtifact variant="preview" />;
    default:
      return (
        <figure className="project-flow" data-variant="preview">
          <figcaption>{architecture.caption}</figcaption>
          <ol>
            {architecture.stages.map((stage) => (
              <li key={stage.id}>{stage.label}</li>
            ))}
          </ol>
        </figure>
      );
  }
}

export function ProjectArtifact({ slug, variant }: { slug: string; variant: ProjectArtifactVariant }) {
  const architecture = getProjectArchitecture(slug);
  if (!architecture) return null;

  return (
    <div data-project-artifact={slug} data-project-artifact-variant={variant}>
      {variant === 'preview' ? (
        <ProjectPreview slug={slug} architecture={architecture} />
      ) : (
        <>
          <ProjectArchitectureArtifact key={slug} architecture={architecture} />
          {slug === 'bike-cli' && <BikeCliArtifact variant="detail" />}
        </>
      )}
    </div>
  );
}
