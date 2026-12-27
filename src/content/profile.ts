import { siteConfig } from '@/constants/site';

export interface ProfileContent {
  name: string;
  headline: string;
  publicDescription: string;
  professionalLabel: string;
  role: string;
  company: string;
  scope: string;
  location: string;
  background: string;
  protocols: string;
  interests: string;
  personal: string;
  languages: string;
  portraitUrl: string;
  websiteUrl: string;
}

export const profileContent: ProfileContent = {
  name: siteConfig.personName,
  headline: 'I help customers see what’s possible and build it with them.',
  publicDescription: `${siteConfig.personName} is a Senior Solutions Engineer at Descope, working with customers on authentication and authorization for users and AI agents. Based in Brooklyn.`,
  professionalLabel: 'Senior Solutions Engineer',
  role: 'Senior Solutions Engineer',
  company: 'Descope',
  scope: 'Enterprise CIAM presales across the U.S. East Coast and Europe',
  location: 'Brooklyn, New York',
  background: 'I’ve spent 6+ years helping startups, global enterprises, and government agencies design customer identity and access management (CIAM) systems.',
  protocols: 'Before a team commits to an architecture, I build a prototype with them. We test how the pieces fit together across web and mobile apps, backend services, and SDKs.',
  interests: 'My favorite demos answer a customer’s question: “Would this work in our environment?” I like building developer tools that let them try it for themselves. Lately, I’ve also been exploring how AI agents can automate parts of presales.',
  personal: 'I like cycling somewhere unnecessarily far away. Amsterdam to Brussels, for instance.',
  languages: 'I grew up speaking Russian and studied Korean in college. At Okta, I gave demos entirely in Russian to developers in Armenia.',
  portraitUrl: '/images/profile-photo.png',
  websiteUrl: siteConfig.canonicalOrigin,
};

export const homePhotoLinks = [
  { label: 'Two cyclists in Amsterdam', href: '/photos?photo=amsterdam' },
  { label: 'All photos', href: '/photos' },
] as const;

export const homeIntro = {
  introduction: `I’m a ${profileContent.role} at ${profileContent.company}. I work with teams across the U.S. East Coast and Europe on sign-in and access for people and AI agents.`,
  context: `Previously at ID.me and Okta. Based in ${profileContent.location}.`,
};
