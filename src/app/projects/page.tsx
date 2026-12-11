import type { Metadata } from 'next';
import { PortfolioLayout } from '@/components/layout/PortfolioLayout';
import { PortfolioProjectIndex } from '@/components/projects/PortfolioProjectIndex';
import { createPageMetadata } from '@/constants/site';

const description = 'Software projects by Steven Barash, with source code, design notes, and current status.';

export const metadata: Metadata = createPageMetadata('/projects', 'Projects', description);

export default function ProjectsPage() {
  return (
    <PortfolioLayout activeHref="/projects">
      <PortfolioProjectIndex />
    </PortfolioLayout>
  );
}
