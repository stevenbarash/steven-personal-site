import Image from 'next/image';
import { getAppsForPlacement } from '@/features/desktop/app-catalog';
import type { DesktopAppId } from '@/features/desktop/types';
import { profileContent } from '@/content/profile';

import { siteConfig } from '@/constants/site';
import { AppLink } from './AppLink';
import { DecodedEmailLink } from './DecodedEmailLink';
import { Win95Icon } from './Win95Icon';

const homeApps = getAppsForPlacement('home');
const primaryApps = homeApps.filter(({ placement }) => placement.group === 0);
const supportingApps = homeApps.filter(({ placement }) => placement.group === 1);

type HomeSectionProps = { statusText: Record<DesktopAppId, string> };

const LauncherList = ({ apps, label, statusText }: HomeSectionProps & { apps: typeof homeApps; label: string }) => (
  <ul className="win95-home-file-list" aria-label={label}>
    {apps.map((app) => (
      <li key={app.id}>
        <AppLink href={app.href} className="win95-home-file-row" data-launcher-for={app.id}>
          <Win95Icon name={app.icon} size={32} />
          <span>
            <strong>{app.placement.label}</strong>
            <small className="win95-metadata">{statusText[app.id]}</small>
          </span>
        </AppLink>
      </li>
    ))}
  </ul>
);

export function HomeSection({ statusText }: HomeSectionProps) {
  return (
    <section className="win95-home-section" aria-labelledby="home-headline">
      <div className="win95-well win95-home-summary">
        <Image
          src={profileContent.portraitUrl}
          alt={`Portrait of ${profileContent.name}`}
          width={80}
          height={80}
          priority
          className="win95-home-portrait"
        />
        <div>
          <p className="win95-metadata"><strong>{profileContent.name}</strong> · {profileContent.role} at {profileContent.company} · {profileContent.location}</p>
          <h1 id="home-headline">{profileContent.headline}</h1>
          <p>{profileContent.background}</p>
          <p className="win95-home-capabilities"><strong>{profileContent.scope}.</strong></p>
        </div>
      </div>

      <div className="win95-home-actions" aria-label="Primary actions">
        <AppLink href="/desktop?app=resume" className="win95-button win95-content-action">Open Resume</AppLink>
        <DecodedEmailLink displayEmail={siteConfig.emailDisplay} className="win95-button win95-content-action">Email Steven</DecodedEmailLink>
        <a href={siteConfig.linkedinUrl} className="win95-button win95-content-action" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">LinkedIn</a>
        <a href={siteConfig.githubUrl} className="win95-button win95-content-action" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">GitHub</a>
        <a href={siteConfig.xUrl} className="win95-button win95-content-action" target="_blank" rel="noopener noreferrer" aria-label="X (opens in a new tab)">X</a>
      </div>

      <div className="win95-group-box win95-home-programs">
        <h2 className="win95-group-box-label">Programs and Files</h2>
        <div className="win95-well">
          <LauncherList apps={primaryApps} label="Programs and Files" statusText={statusText} />
          <div className="win95-separator" />
          <LauncherList apps={supportingApps} label="Supporting programs" statusText={statusText} />
        </div>
      </div>

    </section>
  );
}
