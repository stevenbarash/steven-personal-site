import { expect, test, type APIRequestContext } from '@playwright/test';
import { localizr } from '../../src/components/projects/artifacts/localizr';
import { siteConfig } from '../../src/constants/site';
import { contactContent } from '../../src/content/contact';
import { localizrComparison } from '../../src/content/localizr';
import { galleryPhotos } from '../../src/content/photography';
import { homeIntro, homePhotoLinks, profileContent } from '../../src/content/profile';
import { homepageProjects, publishedProjects } from '../../src/content/projects';
import { resumeData } from '../../src/data/resume';

const headers = { Accept: 'text/markdown' };
const variesOnAccept = /(?:^|,\s*)accept(?:,|$)/i;

async function markdown(request: APIRequestContext, path: string) {
  const response = await request.get(path, { headers });
  expect(response.status(), path).toBe(200);
  expect(response.headers()['content-type'], path).toMatch(/^text\/markdown;\s*charset=utf-8$/i);
  expect(response.headers().vary, path).toMatch(variesOnAccept);
  const body = await response.text();
  expect(body, path).toMatch(/^# .+\n/);
  expect(body, path).not.toMatch(/<!doctype|<\/?[a-z][^>]*>|__next_f|\/_next\/|publicationStatus|evidenceIds|future-case-study/i);
  return body;
}

test('the same URL serves clean Markdown and then a normal browser document', async ({ page, request }) => {
  const body = await markdown(request, '/');
  expect(body).toContain(`# ${profileContent.name}`);
  expect(body).toContain(profileContent.background);
  expect(body).not.toContain('/projects/hisense-canvas-art-import');
  expect(body).toContain(`(mailto:${siteConfig.emailDisplay})`);

  const response = await page.goto('/');
  expect(response?.headers()['content-type']).toContain('text/html');
  expect(response?.headers().vary).toMatch(variesOnAccept);
  expect(response?.headers().vary).toMatch(/\brsc\b/i);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(profileContent.name);
  for (const paragraph of [homeIntro.introduction, homeIntro.context]) {
    expect(body).toContain(paragraph);
    await expect(page.locator('[data-home-hero]')).toContainText(paragraph);
  }
  for (const { name, href, linkLabel } of homepageProjects) {
    const story = await page.getByRole('article', { name, exact: true }).locator('p').innerText();
    expect(body).toContain(`**${name}** — ${story} [${linkLabel}](${siteConfig.canonicalOrigin}${href})`);
  }
  for (const paragraph of [profileContent.personal, profileContent.languages]) {
    expect(body).toContain(paragraph);
    await expect(page.locator('[data-home-about]')).toContainText(paragraph);
  }
  for (const { label, href } of homePhotoLinks) {
    expect(body).toContain(`[${label}](${siteConfig.canonicalOrigin}${href})`);
    await expect(page.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
  }
  await page.getByRole('link', { name: 'Follow a translation through Localizr' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Localizr');
});

test('each HTML document advertises a directly readable Markdown version', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  for (const path of [...paths, '/desktop', '/credits']) {
    const file = path === '/' ? '/index.md' : `${path}.md`;
    const href = siteConfig.canonicalOrigin + file;
    const html = await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('head link[rel="alternate"][type="text/markdown"]')).toHaveAttribute('href', href);
    const alternate = `<${href}>; rel="alternate"; type="text/markdown"`;
    expect(html?.headers().link, path).toContain(alternate);
    expect((await request.head(path)).headers().link, path).toContain(alternate);

    const direct = await request.get(file, { maxRedirects: 0 });
    expect(direct.status(), file).toBe(200);
    expect(direct.headers()['content-type'], file).toContain('text/markdown');
    expect(direct.headers().link, file).toContain(`<${siteConfig.canonicalOrigin}${path}>; rel="canonical"`);
    expect(direct.headers()['x-robots-tag'], file).toContain('noindex');
    expect(await direct.text(), file).toBe(await markdown(request, path));
  }
});

test('direct Markdown handles deep links and HEAD without creating new public pages', async ({ request }) => {
  for (const path of ['/photos.md?photo=amsterdam', '/desktop.md?app=resume']) {
    const file = await request.get(path, { headers: { Accept: 'text/html' } });
    expect(await file.text()).toBe(await markdown(request, path.replace('.md', '')));
  }
  const head = await request.head('/projects/localizr.md');
  expect(head.status()).toBe(200);
  expect(head.headers()['content-type']).toContain('text/markdown');
  expect(await head.text()).toBe('');
  for (const path of ['/projects/future-case-study.md', '/projects/missing.md', '/resume.md.md', '/missing.md']) {
    const missing = await request.get(path, { headers });
    expect(missing.status(), path).toBe(404);
    expect(missing.headers().link ?? '', path).not.toContain('text/markdown');
  }
});

test('only an explicit, preferred Markdown range opts in', async ({ request }) => {
  for (const [accept, expected] of [
    ['*/*', 'text/html'],
    ['text/*', 'text/html'],
    ['text/html,application/xhtml+xml,*/*;q=0.8', 'text/html'],
    ['text/markdown;q=0, */*', 'text/html'],
    ['text/markdown;q=0.4, text/html;q=0.9', 'text/html'],
    ['text/markdown-extra', 'text/html'],
    ['text/html;q=0.4, TEXT/MARKDOWN; charset=UTF-8', 'text/markdown'],
    ['text/markdown, */*', 'text/markdown'],
  ]) {
    const response = await request.get('/contact', { headers: { Accept: accept } });
    expect(response.headers()['content-type'], accept).toContain(expected);
    expect(response.headers().vary, accept).toMatch(variesOnAccept);
  }
});

test('Markdown preserves the experience, contact details, and photo descriptions and links', async ({ request }) => {
  const experience = await markdown(request, '/resume');
  expect(experience).toContain(resumeData.summary);
  expect(experience).toContain(`[Download 1-page PDF](${siteConfig.canonicalOrigin}/Steven-Barash-Resume.pdf)`);
  for (const { company, companyUrl, highlight } of resumeData.experience) {
    expect(experience).toContain(company);
    if (highlight) {
      expect(experience).toContain(`### [${company}](${companyUrl})\n\n**${highlight.title}** — ${highlight.detail}`);
      expect(experience.split(highlight.detail)).toHaveLength(2);
    }
  }
  expect(experience.split('## Honors')[1]).not.toContain('Okta');
  const contact = await markdown(request, '/contact');
  expect(contact).toContain(contactContent.introduction);
  for (const { url } of contactContent.socialLinks) expect(contact).toContain(`(${url})`);
  const photos = await markdown(request, '/photos');
  for (const photo of galleryPhotos) {
    expect(photos).toContain(photo.alt);
    expect(photos).toContain(`(${siteConfig.canonicalOrigin}${photo.src})`);
  }
  const selected = await markdown(request, '/photos?photo=amsterdam');
  expect(selected).toContain('Side by side in Amsterdam');
  expect(selected).not.toContain(galleryPhotos[0].title);
  expect(await markdown(request, '/photos?photo=missing')).toBe(photos);
});

test('the Markdown index leads to published design notes, never draft or unknown projects', async ({ request }) => {
  const index = await markdown(request, '/projects');
  expect(index.match(/^### .+$/gm)).toEqual(['### Where a translation goes', '### What a tap sends']);
  for (const project of publishedProjects) {
    const path = `/projects/${project.slug}`;
    expect(index).toContain(`[${project.name}](${siteConfig.canonicalOrigin}${path})`);
    const detail = await markdown(request, path);
    expect(detail).toContain(`# ${project.name}\n`);
    expect(detail).toContain(project.problem);
    expect(detail).toContain(project.limitations);
    if (project.slug === 'localizr') {
      expect(detail).toContain(`## ${localizrComparison.title}`);
      for (const { phrase, translations } of localizrComparison.examples) {
        expect(detail).toContain(phrase);
        for (const { region, parts } of translations) {
          expect(detail.split(localizr.caption)[0]).toContain(`${region} — ${parts.join('')}`);
        }
      }
      for (const scenario of localizr.scenarios) {
        expect(index).toContain(scenario.summary);
        expect(detail).toContain(scenario.summary);
      }
      for (const stage of localizr.stages) expect(detail).toContain(stage.description);
    } else if (project.slug === 'pult') {
      for (const text of [detail, index]) {
        expect(text).toContain('What the codes mean');
        expect(text).toContain('Each pair of digits is one byte.');
        expect(text).toContain('`06` — Six more bytes follow.');
        expect(text).toContain('`52 04` — 52 identifies a button press (RemoteKeyInject).');
        expect(text).toContain('`08 16` — 08 marks the button number. For Right, 16 in hex means 1 × 16 + 6 = 22.');
        expect(text).toContain('`10 03` — 10 marks the type of press. 03 means a short tap.');
        expect(text).toContain('The TV listens for commands on port 6466.');
        expect(text).toContain('Right (Android key 22) — `06 52 04 08 16 10 03`');
      }
      expect(detail).toContain('pairing on port 6467');
    } else {
      expect(detail).not.toMatch(/^### /m);
      if (project.slug === 'bike-cli') expect(detail).toContain('`bike wear --format csv`');
    }
    if (project.sourceUrl) expect(detail).toContain(`(${project.sourceUrl})`);
    if (project.liveUrl) expect(detail).toContain(`(${project.liveUrl})`);
  }
  for (const path of ['/projects/future-case-study', '/projects/missing', '/speaking']) {
    expect((await request.get(path, { headers })).status(), path).toBe(404);
  }
});

test('HEAD, legacy redirects, utility indexing and non-document requests keep their semantics', async ({ request }) => {
  const head = await request.head('/projects/localizr', { headers });
  expect(head.status()).toBe(200);
  expect(head.headers()['content-type']).toContain('text/markdown');
  expect(head.headers().vary).toMatch(variesOnAccept);
  expect(await head.text()).toBe('');
  const legacy = await request.get('/?app=projects&ref=old', { headers, maxRedirects: 0 });
  expect(legacy.status()).toBe(307);
  expect(legacy.headers().location).toMatch(/\/projects\?ref=old$/);
  for (const path of ['/credits', '/desktop', '/desktop?app=resume']) {
    const response = await request.get(path, { headers });
    expect(response.headers()['content-type'], path).toContain('text/markdown');
    expect(response.headers()['x-robots-tag'], path).toBe('noindex, follow');
  }
  const image = await request.get('/projects/localizr/opengraph-image', { headers });
  expect(image.headers()['content-type']).toBe('image/png');
  const sitemap = await request.get('/sitemap.xml', { headers });
  expect(sitemap.headers()['content-type']).toContain('xml');
  const flight = await request.get('/resume', { headers: { ...headers, RSC: '1' } });
  expect(flight.headers()['content-type']).toContain('text/x-component');
  const post = await request.post('/contact', { headers });
  expect(post.status()).toBe(405);
});
