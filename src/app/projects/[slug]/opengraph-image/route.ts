import { defineOgSkin, renderOgCard } from '@once-ui-system/core/next';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/constants/site';
import { getPublishedProject, getPublishedProjectParams, projectShareImageSize, type ProjectRouteProps } from '../project-route';

export const dynamic = 'force-static';

const projectSkin = defineOgSkin({
  name: siteConfig.personName,
  domain: new URL(siteConfig.canonicalOrigin).hostname,
  background: '#0b0b0b',
  headingFont: 'sans-serif',
  bodyFont: 'sans-serif',
  brand: '#8ce7f6',
  mascot: false,
});

export function generateStaticParams() {
  return getPublishedProjectParams();
}

export async function GET(_request: Request, { params }: ProjectRouteProps) {
  const { slug } = await params;
  const project = getPublishedProject(slug);
  if (!project) return new Response(null, { status: 404 });

  const card = await renderOgCard(projectSkin, {
    title: project.name,
    eyebrow: 'Projects',
    description: project.oneLiner,
  });
  return new ImageResponse(card, projectShareImageSize);
}
