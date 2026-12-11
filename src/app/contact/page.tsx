import type { Metadata } from 'next';
import { Button, Heading, Text } from '@once-ui-system/core';
import { PortfolioLayout } from '@/components/layout/PortfolioLayout';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { contactContent } from '@/content/contact';
import { decodeEmailHref } from '@/lib/email';
import { createPageMetadata } from '@/constants/site';
import styles from './contact.module.css';

export const metadata: Metadata = createPageMetadata('/contact', 'Contact', contactContent.description);

export default function ContactPage() {
  return (
    <PortfolioLayout activeHref="/contact">
      <div className={styles.document}>
        <header className={styles.header}>
          <Heading as="h1" className={styles.pageHeading}>Contact</Heading>
          <div className={styles.primary} data-contact-primary>
            <Text as="p" className={styles.introduction}>{contactContent.introduction}</Text>
            <Button className={styles.email} size="l" variant="primary" href={decodeEmailHref(contactContent.emailDisplay)} aria-label={`Email ${contactContent.emailDisplay}`}>
              {contactContent.emailDisplay}
            </Button>
          </div>
        </header>

        <nav className={styles.otherLinks} data-contact-secondary aria-label="Social profiles">
          <ul className={styles.socialList}>
            {contactContent.socialLinks.map((contact) => (
              <li key={contact.kind}>
                <a
                  className={styles.socialLink}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${contact.label} (opens in a new tab)`}
                >
                  <SocialIcon service={contact.kind} />
                  <span className={styles.socialCopy}>
                    <strong>{contact.label}</strong>
                    <small>{contact.description}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </PortfolioLayout>
  );
}
