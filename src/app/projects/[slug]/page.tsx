import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioLayout } from '@/components/layout/PortfolioLayout';
import { PortfolioProjectDetail } from '@/components/projects/PortfolioProjectDetail';
import { createPageMetadata, siteConfig } from '@/constants/site';
import { getPublishedProject, getPublishedProjectParams, projectShareImageSize, type ProjectRouteProps } from './project-route';

// Published paths remain prerendered by generateStaticParams. Allowing unmatched
// params to reach the catalog guard produces a clean notFound() response on
// Next 16 instead of its internal NoFallbackError log.
export const dynamicParams = true;

export function generateStaticParams() {
  return getPublishedProjectParams();
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProject(slug);
  if (!project) {
    return {
      title: 'Project not found',
      robots: { index: false, follow: true },
    };
  }

  const path = `/projects/${project.slug}`;
  const metadata = createPageMetadata(path, `${project.name} Project`, project.oneLiner);
  const image = {
    url: `${path}/opengraph-image`,
    alt: `${project.name}: ${project.oneLiner}`,
  };

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: [{ ...image, ...projectShareImageSize, type: 'image/png' }],
    },
    twitter: {
      ...metadata.twitter,
      card: 'summary_large_image',
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectRouteProps) {
  const { slug } = await params;
  const project = getPublishedProject(slug);
  if (!project) notFound();

  const path = `/projects/${project.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.oneLiner,
    url: new URL(path, `${siteConfig.canonicalOrigin}/`).href,
    author: { '@id': `${siteConfig.canonicalOrigin}/#person` },
    codeRepository: project.sourceUrl,
    sameAs: [project.sourceUrl, project.liveUrl].filter(Boolean),
    creativeWorkStatus: project.status,
  };

  return (
    <PortfolioLayout activeHref="/projects">
      <script
        data-project-json-ld
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }}
      />
      <PortfolioProjectDetail project={project} />
    </PortfolioLayout>
  );
}
