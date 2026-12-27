import { parse } from 'node:path';
import { getPublishedProject } from '@/app/projects/[slug]/project-route';
import { localizr, scenarioLinks, type ScenarioIndex } from '@/components/projects/artifacts/localizr';
import { pult, tapFrame, type RemoteKey } from '@/components/projects/artifacts/pult';
import { siteConfig } from '@/constants/site';
import { contactContent } from '@/content/contact';
import { localizrComparison } from '@/content/localizr';
import { galleryPhotos, photographyContent } from '@/content/photography';
import { homeIntro, homePhotoLinks, profileContent as profile } from '@/content/profile';
import { homepageProjects, projectsIntroduction, publishedProjects, type ProjectCaseStudy } from '@/content/projects';
import { templateCredit } from '@/content/site';
import { terminalCommands } from '@/data/profile';
import { resumeData, resumeDownload, resumeSkillGroups } from '@/data/resume';
import { getAppsForPlacement } from '@/features/desktop/app-catalog';
import { getAppByLegacyAppId } from '@/features/desktop/navigation';
import { decodeEmailHref } from '@/lib/email';
import type { PhotoItem } from '@/types';

function blocks(...parts: (string | undefined | false)[]) {
  return parts.filter(Boolean).join('\n\n');
}

function list(items: readonly string[]) {
  return items.length ? `- ${items.join('\n- ')}` : '';
}

function link(label: string, href: string) {
  const url = href.startsWith('/') ? siteConfig.canonicalOrigin + href : href;
  return `[${label.replace(/[\\[\]]/g, '\\$&')}](${url})`;
}

const email = link(contactContent.emailDisplay, decodeEmailHref(contactContent.emailDisplay));

function home() {
  return blocks(
    `# ${profile.name}`, profile.headline, homeIntro.introduction, homeIntro.context,
    link('Resume', '/resume'),
    '## Identity & developer platforms', profile.background, profile.protocols,
    '## What I’m interested in', profile.interests,
    '## Projects', list(homepageProjects.map(({ name, summary, linkLabel, href }) => `**${name}** — ${summary} ${link(linkLabel, href)}`)),
    link('All projects', '/projects'),
    '## Outside of work', profile.personal, profile.languages,
    homePhotoLinks.map(({ label, href }) => link(label, href)).join(' · '),
    '## Contact', email, contactContent.socialLinks.map(({ label, url }) => link(label, url)).join(' · '),
    link('More ways to reach me', '/contact'),
  );
}

function resume() {
  const { contact, summary, experience, education, languages, honors } = resumeData;
  return blocks(
    `# Experience: ${profile.name}`, profile.location,
    `${email} · ${link('LinkedIn', contact.linkedin)} · ${link('Website', contact.website)}`,
    link(resumeDownload.label, resumeDownload.href), summary,
    '## Career',
    ...experience.map(job => blocks(
      `### ${job.companyUrl ? link(job.company, job.companyUrl) : job.company}`,
      job.highlight && `**${job.highlight.title}** — ${job.highlight.detail}`,
      ...job.roles.map(role => `${role.title} · ${role.startDate} to ${role.endDate} · ${role.location}`),
      list(job.bullets),
    )),
    '## Capabilities', ...resumeSkillGroups.map(group => blocks(`### ${group.name}`, list(group.skills))),
    '## Education', ...education.map(entry => `${entry.institution}: ${entry.degree}, ${entry.field} (${entry.dates})`),
    '## Languages', list(languages.map(language => `${language.name}: ${language.proficiency}`)),
    '## Honors', list(honors),
  );
}

function projectDiagram(slug: string, detail = false) {
  if (slug === 'pult') {
    const example = tapFrame('Right');
    return blocks(
      `### ${pult.caption}`, pult.summary,
      `**${pult.guide}**`, pult.explanation,
      '**A tap on Right**',
      list(example.fields.map(({ bytes, meaning }) => `\`${bytes.join(' ')}\` — ${meaning}`)),
      pult.connection,
      '**Messages before encryption**',
      list(Object.keys(pult.keys).map(key => {
        const { number, fields } = tapFrame(key as RemoteKey);
        return `${key} (Android key ${number}) — \`${fields.flatMap(field => field.bytes).join(' ')}\``;
      })),
    );
  }
  if (slug !== 'localizr') return;

  const { caption, stages, scenarios } = localizr;
  return blocks(
    `### ${caption}`,
    list(scenarios.map(({ name, summary }, index) => {
      const connections = scenarioLinks(index as ScenarioIndex).map(({ from, to, label }) =>
        `${stages[from].label} → ${stages[to].label} (${label})`);
      return `**${name}** — ${summary} ${connections.join(' · ')}`;
    })),
    detail && list(stages.map(stage => `**${stage.label}** (${stage.tag}) — ${stage.description}`)),
  );
}

function projects() {
  return blocks(
    '# Projects', projectsIntroduction,
    ...publishedProjects.map(({ name, slug, oneLiner, status, technologyLine }) => blocks(
      `## ${link(name, `/projects/${slug}`)}`, oneLiner, `Status: ${status} · ${technologyLine}`,
      projectDiagram(slug),
    )),
  );
}

function translationExamples() {
  const { title, examples } = localizrComparison;
  return blocks(
    `## ${title}`,
    ...examples.map(({ phrase, translations }) => blocks(
      `**${phrase}**`,
      list(translations.map(({ region, parts }) => `${region} — ${parts.join('')}`)),
    )),
  );
}

function projectDetail(project: ProjectCaseStudy) {
  const { sectionHeadings, hardestDecisions, sourceUrl, liveUrl } = project;
  return blocks(
    `# ${project.name}`, project.oneLiner,
    list([`Role: ${project.role}`, `Status: ${project.status}`, `Technologies: ${project.technologies.join(', ')}`]),
    ...project.outcomes, project.limitations && `Limits: ${project.limitations}`,
    sourceUrl && link('Source on GitHub', sourceUrl), liveUrl && link('Live site', liveUrl),
    project.slug === 'localizr' && translationExamples(),
    `## ${sectionHeadings.motivation}`, project.problem, project.motivationAudience,
    `## ${sectionHeadings.mechanism}`, list([...project.approach, ...project.constraints]),
    project.commands && list(project.commands.map(({ label, command }) => `${label} — \`${command}\``)),
    projectDiagram(project.slug, true),
    hardestDecisions.length > 0 && blocks(`## ${sectionHeadings.decisions}`, list(hardestDecisions)),
    link('All projects', '/projects'),
  );
}

function photoCaption({ title, src, alt, location, camera }: PhotoItem) {
  const details = [location !== 'Unknown' && location, camera, alt !== title && alt].filter(Boolean);
  return [link(title, src), ...details].join(' · ');
}

function photos(params: URLSearchParams) {
  const id = params.get('photo');
  const selected = id && galleryPhotos.find(photo => parse(photo.src).name === id);
  return blocks(
    `# Photography by ${profile.name}`, photographyContent.introduction,
    selected ? blocks(photoCaption(selected), link('All photographs', '/photos')) : list(galleryPhotos.map(photoCaption)),
    link('Instagram', siteConfig.instagramUrl),
  );
}

function contact() {
  return blocks(
    `# Contact ${profile.name}`, contactContent.introduction, email,
    list(contactContent.socialLinks.map(({ label, url, description }) => `${link(label, url)}: ${description}`)),
  );
}

function credits() {
  return blocks(
    '# Credits', `## ${templateCredit.title}`, templateCredit.attribution, templateCredit.license,
    link('Template source', templateCredit.sourceUrl), link('License terms', templateCredit.licenseUrl),
  );
}

function desktop(params: URLSearchParams) {
  const app = getAppByLegacyAppId(params.get('app'));
  switch (app?.id) {
    case 'profile': return home();
    case 'projects': return projects();
    case 'resume': return resume();
    case 'photos': return photos(params);
    case 'contact': return contact();
    case 'terminal': return blocks(`# ${app.label}`, list(terminalCommands.map(({ command }) => `\`${command}\``)));
    case 'help': return blocks(
      '# Using this desktop',
      'Open applications from Start, double-click an icon, or tap it on a touch screen. Use Back and Forward to switch applications.',
      'Use the arrow keys to move through menus and tabs, Enter or Space to select, and Escape to close a menu.',
      link('About this site', '/desktop?app=about-site'),
    );
    case 'about-site': return blocks('# About this site', link('Site design notes', '/projects/personal-site'), link('Credits', '/credits'));
    default: return blocks(
      `# ${profile.name}: Windows 95 desktop`, profile.headline, profile.background, profile.scope,
      list(getAppsForPlacement('home').map(({ placement, href }) => link(placement.label, href))),
      link('Main site', '/'),
    );
  }
}

// Resolve before rendering so HEAD can check publication without building a response body.
export function getMarkdownPage(pathname: string): ((params: URLSearchParams) => string) | undefined {
  switch (pathname) {
    case '/': return home;
    case '/resume': return resume;
    case '/projects': return projects;
    case '/photos': return photos;
    case '/contact': return contact;
    case '/credits': return credits;
    case '/desktop': return desktop;
  }
  if (pathname.startsWith('/projects/')) {
    const project = getPublishedProject(pathname.slice('/projects/'.length));
    if (project) return () => projectDetail(project);
  }
}
