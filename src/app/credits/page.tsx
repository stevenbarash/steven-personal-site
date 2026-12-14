import type { Metadata } from 'next';
import { Column, Heading, Row, SmartLink, Text } from '@once-ui-system/core';
import { PortfolioLayout } from '@/components/layout/PortfolioLayout';
import { createPageMetadata } from '@/constants/site';
import { templateCredit } from '@/content/site';

const description = 'Design attribution and template license for Steven Barash’s personal site.';
export const metadata: Metadata = {
  ...createPageMetadata('/credits', 'Credits', description),
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <PortfolioLayout activeHref="/credits">
      <Column as="article" maxWidth="s" gap="32">
        <Heading as="h1" variant="display-strong-s">Credits</Heading>
        <Column as="section" gap="16" aria-labelledby="template-credit-heading">
          <Heading as="h2" id="template-credit-heading" variant="heading-strong-l">{templateCredit.title}</Heading>
          <Text as="p" variant="body-default-l">{templateCredit.attribution}</Text>
          <Text as="p" onBackground="neutral-weak">{templateCredit.license}</Text>
          <Row gap="24" wrap>
            <SmartLink className="portfolio-credits-link" href={templateCredit.sourceUrl} target="_blank" rel="noopener noreferrer">
              Template source
            </SmartLink>
            <SmartLink className="portfolio-credits-link" href={templateCredit.licenseUrl} target="_blank" rel="noopener noreferrer">
              License terms
            </SmartLink>
          </Row>
        </Column>
      </Column>
    </PortfolioLayout>
  );
}
