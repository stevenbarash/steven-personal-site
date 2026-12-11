import type { Metadata } from 'next';
import { DesktopEnvironment } from '@/components/layout/DesktopEnvironment';
import { publishedProjects } from '@/content/projects';
import { getAppsForPlacement } from '@/features/desktop/app-catalog';
import type { DesktopAppId } from '@/features/desktop/types';
import { AboutSiteSection, HelpSection } from '@/components/ui/win95/HelpSection';
import { HomeSection } from '@/components/ui/win95/HomeSection';
import { ContactSection } from '@/components/ui/win95/ContactSection';
import { PhotographySection } from '@/components/ui/win95/PhotographySection';
import { ProfileSection } from '@/components/ui/win95/ProfileSection';
import { ProjectIndex } from '@/components/ui/win95/ProjectIndex';
import { ResumeSection } from '@/components/ui/win95/ResumeSection';
import { Terminal } from '@/components/ui/win95/Terminal';
import { photographs } from '@/content/photography';
import { profileData, terminalCommands } from '@/data/profile';
import { resumeData } from '@/data/resume';
import { createPageMetadata } from '@/constants/site';

export const metadata: Metadata = {
  ...createPageMetadata('/desktop', 'Windows 95 Version', 'A functional Windows 95 version of Steven Barash’s personal site.'),
  robots: { index: false, follow: true },
};

// Compute counts on the server without sending the project catalog to the client.
const statusText: Record<DesktopAppId, string> = {
  home: `${getAppsForPlacement('home').length} objects`,
  profile: 'Profile ready',
  projects: `${publishedProjects.length} projects`,
  contact: 'Contact options ready',
  photos: 'Ready to browse photos',
  terminal: 'Command prompt ready',
  resume: 'Resume ready',
  help: 'Help topics ready',
  'about-site': 'Site information ready',
};

export default function DesktopPage() {
  return (
    <DesktopEnvironment
      statusText={statusText}
      apps={{
        home: <HomeSection statusText={statusText} />,
        profile: <ProfileSection profile={profileData} />,
        projects: <ProjectIndex />,
        contact: <ContactSection />,
        photos: <PhotographySection photos={photographs} />,
        terminal: <Terminal commands={terminalCommands} />,
        resume: <ResumeSection resume={resumeData} />,
        help: <HelpSection />,
        'about-site': <AboutSiteSection />,
      }}
    />
  );
}
