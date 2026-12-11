import { publishedProjects } from '@/content/projects';

export interface ProjectRouteProps {
  params: Promise<{ slug: string }>;
}

export const projectShareImageSize = { width: 1200, height: 630 } as const;

export function getPublishedProject(slug: string) {
  return publishedProjects.find((project) => project.slug === slug);
}

export function getPublishedProjectParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}
