import { expect, test } from '@playwright/test';
import { publishedProjects, projectCatalog } from '../../src/content/projects';
import { siteConfig } from '../../src/constants/site';

const expectedProjects = [
  { slug: 'localizr', name: 'Localizr' },
  { slug: 'hisense-canvas-art-import', name: 'Hisense Canvas Art Uploader' },
  { slug: 'pult', name: 'Pult' },
  { slug: 'uptick', name: 'Uptick' },
  { slug: 'bike-cli', name: 'bike-cli' },
  { slug: 'personal-site', name: 'Personal Site' },
] as const;

const expectedSlugs = expectedProjects.map(({ slug }) => slug);
const previewExpectations = [
  ['localizr', 'Where a translation goes'],
  ['hisense-canvas-art-import', 'From image to native Art Mode'],
  ['pult', 'Pairing and control path'],
  ['uptick', 'Which version does Uptick check?'],
  ['bike-cli', 'Ride forecasts and activity history'],
  ['personal-site', 'One project catalog, two interfaces'],
] as const;
const governanceVocabulary = /evidence-backed|published|proof|drafts excluded|publication|first-party proof|evidence record/i;
const canonicalUrl = (path: string) => new URL(path, `${siteConfig.canonicalOrigin}/`).href;


test('published project catalog is the route source of truth and excludes drafts and Identity Work', () => {
  expect(publishedProjects.map(({ slug }) => slug)).toEqual(expectedSlugs);
  expect(publishedProjects.every(({ publicationStatus }) => publicationStatus === 'published')).toBe(true);
  expect(JSON.stringify(publishedProjects)).not.toMatch(/future-case-study|Identity Work/i);
  expect(projectCatalog.some(({ publicationStatus }) => publicationStatus === 'draft')).toBe(true);
});


test('project index exposes published case-study destinations and registered previews', async ({ page }) => {
  const response = await page.goto('/projects');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('body')).not.toContainText(governanceVocabulary);
  await expect(page.getByRole('main')).not.toContainText(/future-case-study|Identity Work/i);
  await expect(page.getByRole('list', { name: 'Projects' }).locator(':scope > li')).toHaveCount(expectedProjects.length);

  for (const project of expectedProjects) {
    const row = page.getByRole('listitem').filter({ has: page.getByRole('heading', { name: project.name, exact: true }) });
    const titleLink = row.getByRole('link', { name: project.name, exact: true });
    await expect(titleLink).toHaveAttribute('href', `/projects/${project.slug}`);
    await expect(row.locator(`a[href="/projects/${project.slug}"]`)).toHaveCount(1);
  }

  for (const [slug, caption] of previewExpectations) {
    const preview = page.locator(`[data-project-artifact="${slug}"][data-project-artifact-variant="preview"]`);
    await expect(preview.getByRole('figure', { name: caption })).toBeVisible();
    await expect(preview.getByRole('button')).toHaveCount(0);
    await expect(preview.getByRole('radio')).toHaveCount(2);
    const explanation = preview.locator('[aria-live]');
    const initial = await explanation.innerText();
    await preview.locator('label').last().click();
    await expect(preview.getByRole('radio').last()).toBeChecked();
    await expect(explanation).not.toHaveText(initial);
  }
});


test('mobile project title and breadcrumb links meet the 44px floor', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects');
  for (const project of expectedProjects) {
    const box = await page.getByRole('link', { name: project.name, exact: true }).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  const first = page.getByRole('link', { name: 'Localizr', exact: true });
  await expect(first).toBeInViewport({ ratio: 1 });
  await first.click();
  await expect(page).toHaveURL('/projects/localizr');
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Projects' });
  const box = await breadcrumb.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.height).toBeGreaterThanOrEqual(44);
});


test('project detail has an accessible article, breadcrumb, and safe source destinations', async ({ page }) => {
  await page.goto('/projects/personal-site');
  await expect(page.getByRole('heading', { level: 1, name: 'Personal Site' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('body')).not.toContainText(governanceVocabulary);
  await expect(page.getByRole('article', { name: 'Personal Site', exact: true })).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');

  const source = page.getByRole('link', { name: 'View source on GitHub' });
  await expect(source).toHaveAttribute('href', `${siteConfig.githubUrl}/steven-personal-site`);
  await expect(source).toHaveAttribute('target', '_blank');
  await expect(source).toHaveAttribute('rel', /noopener/);
  await expect(source).toHaveAttribute('rel', /noreferrer/);
  await expect(page.getByRole('link', { name: 'Open the live site' })).toHaveAttribute('href', siteConfig.canonicalOrigin);
});

const architectureExpectations = [
  ['localizr', 'Where a translation goes', 'Choose a dialect', 'Check request', 'Localizr API', 'cached translation', 'Check request to Translate (Prompt)'],
  ['hisense-canvas-art-import', 'From image to native Art Mode', 'Prepare images', 'Open TV upload', 'Art Mode', 'temporary upload address', 'Open TV upload to Upload images (QR link)'],
  ['pult', 'Pairing and control path', 'Choose a TV', 'Pair once', 'Port 6467', 'Keychain', 'Pair once to Open a session (Identity)'],
  ['uptick', 'Which version does Uptick check?', 'Open a manifest', 'Read versions', 'Rust language server', 'lockfile', 'Read versions to Check packages'],
  ['bike-cli', 'Ride forecasts and activity history', 'Get forecast', 'Choose clothing', 'bike now · bike wear', 'Neither needs a Strava account', 'Get forecast to Choose clothing'],
  ['personal-site', 'One project catalog, two interfaces', 'Typed content', 'Public projects', '/projects', 'public index', 'Public projects to Design notes (Slug)'],
] as const;

for (const [slug, caption, firstStage, nextStage, nextTag, description, connection] of architectureExpectations) {
  test(`${slug} architecture explains its selected stage with keyboard input`, async ({ page }) => {
    await page.goto(`/projects/${slug}`);
    const artifact = page.locator(`[data-project-artifact="${slug}"][data-project-artifact-variant="detail"]`);
    const figure = artifact.getByRole('figure', { name: caption });
    const diagram = figure.getByRole('group', { name: `${caption} diagram`, exact: true });
    const first = diagram.getByRole('button', { name: firstStage, exact: true });
    const next = diagram.getByRole('button', { name: nextStage, exact: true });
    await expect(figure.getByRole('heading', { level: 3, name: firstStage })).toBeVisible();
    await expect(first).toHaveAttribute('aria-pressed', 'true');

    await first.focus();
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await expect(next).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Enter');
    await expect(figure.getByRole('heading', { level: 3, name: nextStage })).toBeVisible();
    await expect(figure.locator('[aria-live="polite"]')).toContainText(description);
    await expect(diagram.locator('[aria-live]').getByText(nextTag, { exact: true })).toBeVisible();
    await expect(first).toHaveAttribute('aria-pressed', 'false');
    await expect(next).toHaveAttribute('aria-pressed', 'true');
    await expect(next).toBeFocused();
    await expect(figure.getByRole('listitem').filter({ hasText: connection })).toHaveCount(1);
  });
}

test('cache hits bypass the provider and selecting it restores the full path', async ({ page }) => {
  await page.goto('/projects/localizr');
  const figure = page.getByRole('figure');
  await figure.getByRole('radio', { name: 'New translation' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(figure.getByRole('radio', { name: 'Cache hit' })).toBeChecked();
  await expect(figure.getByRole('listitem')).toHaveText([
    'Choose a dialect to Check request (Session)',
    'Check request to Save to history (Cache hit)',
  ]);
  await expect(figure.getByRole('button', { name: 'Check request' })).toHaveAttribute('aria-pressed', 'true');
  const provider = figure.getByRole('button', { name: 'Translate' });
  await provider.focus();
  await page.keyboard.press('Enter');
  await expect(provider).toBeFocused();
  await expect(provider).toHaveAttribute('aria-pressed', 'true');
  await expect(figure.getByRole('radio', { name: 'New translation' })).toBeChecked();
  await expect(figure.getByRole('listitem')).toHaveCount(3);
  await expect(figure.locator('[aria-live]')).toContainText('phonetic reading');
});

test('a saved TV skips pairing and still sends commands through the session', async ({ page }) => {
  await page.goto('/projects/pult');
  const figure = page.getByRole('figure');
  await figure.getByText('Reconnect', { exact: true }).click();
  await expect(figure.getByRole('listitem')).toHaveText([
    'Choose a TV to Open a session (Paired)',
    'Open a session to Control the TV (Protobuf)',
  ]);
  await expect(figure.locator('[aria-live]')).toContainText('mutual TLS');
  await expect(figure.getByText('6466', { exact: true })).toBeVisible();
  await expect(figure.getByText('6467', { exact: true })).toHaveCount(0);
  await expect(figure.getByText('RemoteKeyInject', { exact: true })).toBeVisible();
});

test('switching the version source updates the inspected stage without moving it', async ({ page }) => {
  await page.goto('/projects/uptick#architecture');
  const figure = page.getByRole('figure');
  const parse = figure.getByRole('button', { name: 'Read versions' });
  await parse.click();
  await expect(figure.locator('[aria-live]')).toContainText('supported lockfile');
  await expect(figure.getByText('demo@1.2.4', { exact: true })).toBeVisible();
  await figure.getByText('No pin', { exact: true }).click();
  await expect(parse).toHaveAttribute('aria-pressed', 'true');
  await expect(figure.locator('[aria-live]')).toContainText('minimum version');
  await expect(figure.getByText('demo@1.2.0', { exact: true })).toBeVisible();
  await expect(figure.getByRole('listitem').nth(1)).toHaveText('Read versions to Check packages (Minimum)');
});

test('bike-cli shows the local data path alongside copyable command examples', async ({ page }) => {
  await page.goto('/projects/bike-cli');
  await page.getByRole('button', { name: 'Total the week' }).click();
  await expect(page.locator('figure [aria-live="polite"]')).toContainText('saved activities');
  await expect(page.getByRole('radio', { name: 'Ride history' })).toBeChecked();
  await expect(page.locator('figure').getByRole('listitem')).toHaveText(['Sync rides to Total the week (Local file)']);
  const examples = page.getByRole('figure', { name: 'Weather and clothing commands' });
  await expect(examples.locator('code')).toHaveText(['bike now', 'bike now --format json', 'bike wear --format csv']);
});

test.describe('touch architecture diagrams', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, reducedMotion: 'reduce' });

  test('all stages fit a narrow phone and taps work without animated flow', async ({ page }) => {
    for (const [slug, caption, , nextStage] of architectureExpectations) {
      await page.goto(`/projects/${slug}`);
      const figure = page.getByRole('figure', { name: caption });
      const diagram = figure.getByRole('group', { name: `${caption} diagram`, exact: true });
      const next = diagram.getByRole('button', { name: nextStage, exact: true });
      await expect(diagram.getByRole('button')).toHaveCount(4);
      for (const hitArea of await diagram.getByRole('button').all()) {
        const box = await hitArea.boundingBox();
        expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
        expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
        expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
        expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
      }
      await figure.locator('label').last().tap();
      await expect(figure.getByRole('radio').last()).toBeChecked();
      expect(await diagram.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
      await next.tap();
      await expect(next).toHaveAttribute('aria-pressed', 'true');
      await expect(figure.getByRole('heading', { level: 3, name: nextStage })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
});


test('project pages exclude private evidence and unverified claims', async ({ page }) => {
  await page.goto('/projects/pult');
  await expect(page.locator('body')).not.toContainText('pult-project');

  await page.goto('/projects/bike-cli');
  await expect(page.locator('body')).not.toContainText(/training notes|locally stored training notes/i);

  await page.goto('/projects/personal-site');
  await expect(page.locator('body')).not.toContainText(/traffic|conversion|third-party design validation/i);
});

test('unknown and draft project slugs return guarded 404s', async ({ page, request }) => {
  for (const slug of ['does-not-exist', 'future-case-study']) {
    const response = await request.get(`/projects/${slug}`);
    expect(response.status()).toBe(404);

    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole('heading', { level: 1, name: 'Project not found' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to projects' })).toHaveAttribute('href', '/projects');
    await expect(page.locator('body')).not.toContainText(/Identity Work|future-case-study/i);
  }
});

test('project index metadata is unique and canonical', async ({ page }) => {
  await page.goto('/projects');
  await expect(page).toHaveTitle('Projects | Steven Barash');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description?.trim()).toBeTruthy();
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description!);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonicalUrl('/projects'));
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonicalUrl('/projects'));
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Projects | Steven Barash');
});

for (const project of expectedProjects) {
  test(`${project.name} metadata is unique, canonical, and carries SoftwareSourceCode JSON-LD`, async ({ page }) => {
    const path = `/projects/${project.slug}`;
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(`${project.name} Project | Steven Barash`);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.trim()).toBeTruthy();
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description!);
    await expect(page.getByRole('article', { name: project.name, exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('main')).not.toContainText(/future-case-study|Identity Work/i);
    await expect(page.locator('[data-testid="application-window"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonicalUrl(path));
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonicalUrl(path));
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', `${project.name} Project | Steven Barash`);

    const routeScript = page.locator('script[data-project-json-ld][type="application/ld+json"]');
    await expect(routeScript).toHaveCount(1);
    const jsonLd = JSON.parse(await routeScript.textContent() ?? '{}');
    expect(jsonLd['@type']).toBe('SoftwareSourceCode');
    expect(jsonLd.programmingLanguage ?? []).not.toContain('Next.js');
    expect(jsonLd.url).toBe(canonicalUrl(path));
    expect(jsonLd.author).toEqual({ '@id': `${siteConfig.canonicalOrigin}/#person` });
    if (project.slug === 'localizr') {
      expect(jsonLd.codeRepository).toBeUndefined();
      expect(jsonLd.sameAs).toEqual(['https://localizr.barash.me']);
    } else {
      expect(jsonLd.codeRepository).toBe(`${siteConfig.githubUrl}/${project.slug === 'uptick' ? 'uptick-zed' : project.slug === 'personal-site' ? 'steven-personal-site' : project.slug}`);
    }
    if (project.slug === 'personal-site') expect(jsonLd.sameAs).toContain(siteConfig.canonicalOrigin);
    expect(JSON.stringify(jsonLd)).not.toContain('"@type":"Person"');
  });
}

test('sitemap publishes index and detail routes without query URLs, drafts, or Identity Work', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml).toContain(`<loc>${canonicalUrl('/projects')}</loc>`);
  for (const slug of expectedSlugs) expect(xml).toContain(`<loc>${canonicalUrl(`/projects/${slug}`)}</loc>`);
  expect(xml).not.toContain('?app=projects');
  expect(xml).not.toMatch(/future-case-study|Identity Work/i);
});

test('project routes have a working skip link and keyboard-visible focus', async ({ page }) => {
  for (const path of ['/projects', '/projects/pult']) {
    await page.goto(path);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
  }

  const source = page.getByRole('link', { name: 'View source on GitHub' });
  await source.focus();
  await expect(source).toBeFocused();
  expect(await source.evaluate((node) => getComputedStyle(node).outlineStyle)).not.toBe('none');
});

test('project routes fit 390px and provide 44px primary links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/projects', '/projects/pult']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }


  for (const locator of [
    page.getByRole('link', { name: 'View source on GitHub' }),
    page.getByRole('link', { name: 'Back to projects' }),
  ]) {
    const box = await locator.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  }
});

test('Windows 95 Project Explorer remains available only on the desktop route', async ({ page, request }) => {
  const response = await request.get('/desktop?app=projects');
  expect(response.status()).toBe(200);

  await page.goto('/desktop?app=projects');
  await expect(page).toHaveURL('/desktop?app=projects');
  await expect(page.locator('.win95-title-bar').getByText('PROJECTS - Project Explorer', { exact: true })).toBeVisible();
  await expect(page.locator('.win95-project-index')).toBeVisible();
  await expect(page.locator('.win95-project-file-row')).toHaveCount(expectedProjects.length);
  await expect(page.locator('.win95-status-bar')).toContainText(`${expectedProjects.length} projects`);
  await expect(page.locator('.win95-project-readme')).toContainText(`${expectedProjects.length} software projects`);
  await expect(page.locator('.win95-project-index')).not.toContainText(governanceVocabulary);
});
