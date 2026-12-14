import { siteConfig } from '@/constants/site';

export type PublicationStatus = 'published' | 'draft';

export interface PublishableEntry {
  publicationStatus: PublicationStatus;
}

export function selectPublished<T extends PublishableEntry>(entries: readonly T[]): T[] {
  return entries.filter(({ publicationStatus }) => publicationStatus === 'published');
}

/** Canonical site identity remains owned by siteConfig. */
export const siteContent = siteConfig;

export const templateCredit = {
  title: 'Magic Portfolio by Once UI',
  attribution: `This site is adapted from Magic Portfolio, created by Once UI. Navigation, styling, and page layouts have been customized for ${siteConfig.personName}.`,
  license: 'The original template is licensed under Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0).',
  sourceUrl: 'https://github.com/once-ui-system/magic-portfolio',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
};
