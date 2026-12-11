import type { ComponentType } from 'react';
import { PultProtocolArtifact } from '@/components/projects/PultProtocolArtifact';
import { BikeCliArtifact } from './BikeCliArtifact';
import { PersonalSiteArchitectureArtifact } from './PersonalSiteArchitectureArtifact';
import { ProjectArchitectureArtifact } from './ProjectArchitectureArtifact';
import { getProjectArchitecture } from './projectArchitectures';
import { UptickFlowArtifact } from './UptickFlowArtifact';

type ProjectArtifactVariant = 'preview' | 'detail';
type ArtifactComponent = ComponentType<{ variant: ProjectArtifactVariant }>;

const PultArtifact: ArtifactComponent = ({ variant }) => (
  <PultProtocolArtifact className={`pult-protocol-flow project-artifact-${variant}`} />
);

const staticArtifacts = {
  pult: PultArtifact,
  uptick: UptickFlowArtifact,
  'bike-cli': BikeCliArtifact,
  'personal-site': PersonalSiteArchitectureArtifact,
} satisfies Record<string, ArtifactComponent>;

function hasStaticArtifact(slug: string): slug is keyof typeof staticArtifacts {
  return Object.hasOwn(staticArtifacts, slug);
}

export function ProjectArtifact({ slug, variant }: { slug: string; variant: ProjectArtifactVariant }) {
  const architecture = variant === 'detail' ? getProjectArchitecture(slug) : undefined;
  const StaticArtifact = hasStaticArtifact(slug) ? staticArtifacts[slug] : undefined;
  const artifact = architecture
    ? <ProjectArchitectureArtifact key={slug} architecture={architecture} />
    : StaticArtifact && <StaticArtifact variant={variant} />;

  if (!artifact) return null;
  return (
    <div data-project-artifact={slug} data-project-artifact-variant={variant}>
      {artifact}
    </div>
  );
}
