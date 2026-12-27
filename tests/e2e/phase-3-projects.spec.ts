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

  await expect(page.locator('[data-project-artifact]')).toHaveCount(2);
  const translation = page.getByRole('figure', { name: 'Where a translation goes' });
  await expect(translation.getByRole('button')).toHaveCount(0);
  await translation.getByText('Cache hit', { exact: true }).click();
  await expect(translation.locator('[aria-live]')).toContainText('without a model call');

  const remote = page.getByRole('figure', { name: 'What a tap sends' });
  await expect(remote.getByText('Android key 22 is 16 in hex.')).toBeVisible();
  const guide = remote.locator('details');
  await expect(guide.locator('dl')).toBeHidden();
  await guide.getByText('What the codes mean').click();
  await expect(guide.getByText(/For Right, 16 in hex/)).toBeVisible();
  await remote.getByRole('button', { name: 'Down' }).click();
  await expect(remote.getByRole('status')).toContainText('Down, Android key 20, hex 14. Photo 5');
  await expect(guide.getByText(/For Down, 14 in hex means 1 × 16 \+ 4 = 20/)).toBeVisible();
  await expect(translation.getByRole('radio', { name: 'Cache hit' })).toBeChecked();
});

for (const slug of ['hisense-canvas-art-import', 'uptick', 'bike-cli', 'personal-site']) {
  test(slug + ' has a plain writeup without an architecture diagram', async ({ page }) => {
    await page.goto('/projects/' + slug);
    await expect(page.getByRole('article')).toBeVisible();
    await expect(page.locator('main [data-project-artifact], main figure, main #architecture')).toHaveCount(0);
  });
}

test('project rows without diagrams align titles, summaries and metadata', async ({ page }) => {
  await page.goto('/projects');
  await page.evaluate(() => document.fonts.ready);
  const rows = page.locator('main article:not(:has(figure))');
  await expect(rows).toHaveCount(4);

  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const positions = await rows.evaluateAll(articles => articles.map(article => {
      // An empty inline block sits on the text baseline, even across different font sizes.
      function baseline(element: Element) {
        const marker = document.createElement('span');
        marker.style.display = 'inline-block';
        element.prepend(marker);
        const y = Math.round(marker.getBoundingClientRect().top);
        marker.remove();
        return y;
      }

      const labels = Array.from(article.querySelectorAll('dt'));
      const values = Array.from(article.querySelectorAll('dd'));
      return {
        title: baseline(article.querySelector('h2 a span')!),
        summary: baseline(article.querySelector('p')!),
        columns: labels.map(label => label.getBoundingClientRect().left),
        labels: labels.map(baseline),
        values: values.map(baseline),
      };
    }));

    for (const row of positions) {
      if (width >= 768) {
        expect(row.columns).toEqual(positions[0].columns);
        expect(row.labels).toEqual([row.title, row.title]);
        expect(row.values).toEqual([row.summary, row.summary]);
      } else {
        expect(row.labels[0]).toBeGreaterThan(row.summary);
        expect(row.labels).toEqual(row.values);
      }
    }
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

test('Localizr compares regional Spanish before the diagram without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 768, height: 820 } });
  try {
    await page.goto('/projects/localizr#translation');
    const region = page.getByRole('region', { name: 'Spanish by region' });
    const live = region.getByRole('link', { name: 'Open the live site' });
    await expect(live).toBeInViewport();
    await live.click({ trial: true });
    await expect(region.locator('dt:visible')).toHaveText(['Mexico', 'Colombia', 'Spain']);
    const lines = region.locator('dd:visible');
    await expect(lines).toHaveText(['¿Puedes abrir la cajuela?', '¿Puedes abrir el baúl?', '¿Puedes abrir el maletero?']);
    expect(await lines.evaluateAll(nodes => nodes.map(node => node.getAttribute('lang')))).toEqual(['es-MX', 'es-CO', 'es-ES']);
    const trunk = region.getByRole('radio', { name: 'Can you open the trunk?' });
    const pen = region.getByRole('radio', { name: 'Can I borrow a pen?' });
    await expect(trunk).toHaveAccessibleDescription(/cajuela.*baúl.*maletero/);
    await trunk.press('ArrowRight');
    await expect(pen).toBeChecked();
    await expect(pen).toHaveAccessibleDescription(/pluma.*esfero.*boli/);
    await expect(lines).toHaveText(['¿Me prestas una pluma?', '¿Me prestas un esfero?', '¿Me dejas un boli?']);
    const diagram = page.getByRole('heading', { name: 'Where a translation goes' });
    expect((await diagram.boundingBox())!.y).toBeGreaterThan((await lines.last().boundingBox())!.y);
  } finally {
    await page.close();
  }
});

test('Localizr explains the selected stage with keyboard input', async ({ page }) => {
  await page.goto('/projects/localizr#architecture');
  await expect(page.getByRole('heading', { name: 'Where a translation goes' })).toBeInViewport();
  const figure = page.getByRole('figure', { name: 'Where a translation goes' });
  const first = figure.getByRole('button', { name: 'Choose a dialect' });
  const next = figure.getByRole('button', { name: 'Check request' });
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await first.focus();
  await page.keyboard.press('Tab');
  await expect(next).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(figure.getByRole('heading', { level: 3, name: 'Check request' })).toBeVisible();
  await expect(figure.locator('[aria-live]')).toContainText('cached translation');
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(next).toHaveAttribute('aria-pressed', 'true');
  await expect(next).toBeFocused();
  await expect(figure.getByRole('listitem').filter({ hasText: 'Check request to Translate (Prompt)' })).toHaveCount(1);
});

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

test('Pult shows the framed key message and moves the simulated TV selection', async ({ page }) => {
  await page.goto('/projects/pult#architecture');
  const figure = page.getByRole('figure', { name: 'What a tap sends' });
  const select = figure.getByRole('button', { name: 'OK' });
  const message = figure.getByText('Pult sends “Right”', { exact: true });
  const guide = figure.locator('details');
  await expect(guide.getByText(/Each pair of digits is one byte/)).toBeVisible();
  await expect(guide.getByRole('definition')).toHaveText([
    'Six more bytes follow.',
    /52 identifies a button press .*04 gives its size in bytes/,
    /08 marks the button number.*For Right, 16 in hex means 1 × 16 \+ 6 = 22/,
    /10 marks the type of press.*03 means a short tap/,
  ]);
  await expect(guide).toContainText('The TV listens for commands on port 6466');
  const control = figure.getByRole('group', { name: 'iPhone remote' });
  const photos = figure.locator('img:visible');
  await expect(photos).toHaveCount(6);
  const dial = await control.boundingBox();
  const packet = await message.locator('../..').boundingBox();
  const screen = await photos.first().boundingBox();
  expect(packet!.x).toBeGreaterThan(dial!.x + dial!.width);
  expect(packet!.x + packet!.width).toBeLessThan(screen!.x);
  await expect(figure.getByRole('status')).toContainText('Photo 2 of 6 selected');
  await select.focus();
  for (const [key, number, hex, location] of [
    ['Down', 20, '14', 'Photo 5'], ['Right', 22, '16', 'Photo 6'],
    ['Up', 19, '13', 'Photo 3'], ['Left', 21, '15', 'Photo 2'], ['OK', 23, '17', 'Photo 2 of 6 open'],
  ] as const) {
    await page.keyboard.press(key === 'OK' ? 'Enter' : 'Arrow' + key);
    await expect(select).toBeFocused();
    await expect(figure.getByRole('status')).toContainText(location);
    await expect(figure.getByText(`Pult sends “${key}”`)).toBeVisible();
    await expect(figure.getByText(`Android key ${number} is ${hex} in hex.`)).toBeVisible();
    const groups = ['06', '52 04', '08 ' + hex, '10 03'];
    await expect(figure.locator('div > span > code')).toHaveText(groups);
    await expect(figure.locator('code b')).toHaveText(hex);
    await expect(guide.getByRole('term')).toHaveText(groups);
    await expect(guide).toContainText(`For ${key}, ${hex} in hex means 1 × 16 + ${number - 16} = ${number}.`);
  }
  await expect(photos).toHaveCount(1);
  await select.click();
  await expect(photos).toHaveCount(6);
  await expect(page.getByRole('article')).toContainText('pairing on port 6467');
  await expect(page.getByRole('article')).toContainText('mutual TLS connection on port 6466');
});

test('Pult keeps the codes below the remote and TV when text is enlarged', async ({ page }) => {
  await page.goto('/projects/pult#architecture');
  const figure = page.getByRole('figure', { name: 'What a tap sends' });
  for (const [width, fontSize] of [[900, 24], [320, 32]]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(size => { document.documentElement.style.fontSize = size + 'px'; }, fontSize);
    const message = await figure.getByText('Pult sends “Right”').boundingBox();
    for (const control of [figure.getByRole('group', { name: 'iPhone remote' }), figure.locator('img').last()]) {
      const bounds = await control.boundingBox();
      expect(message!.y).toBeGreaterThan(bounds!.y + bounds!.height);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('bike-cli keeps copyable commands in the writeup', async ({ page }) => {
  await page.goto('/projects/bike-cli');
  await expect(page.locator('article dl code')).toHaveText(['bike now', 'bike now --format json', 'bike wear --format csv']);
});

test.describe('touch architecture diagrams', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, reducedMotion: 'reduce' });

  for (const slug of ['localizr', 'pult']) {
    test(slug + ' fits a narrow phone and supports taps with motion reduced', async ({ page }) => {
      await page.goto('/projects/' + slug);
      const figure = page.getByRole('figure');
      const buttons = figure.getByRole('button');
      await expect(buttons).toHaveCount(slug === 'pult' ? 5 : 4);
      for (const hitArea of await buttons.all()) {
        const box = await hitArea.boundingBox();
        expect(box!.width).toBeGreaterThanOrEqual(44);
        expect(box!.height).toBeGreaterThanOrEqual(44);
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(320);
      }
      if (slug === 'localizr') {
        await figure.getByText('Cache hit', { exact: true }).tap();
        await expect(figure.getByRole('radio').last()).toBeChecked();
        await figure.getByRole('button', { name: 'Translate' }).tap();
        await expect(figure.getByRole('heading', { level: 3, name: 'Translate' })).toBeVisible();
      } else {
        await figure.getByRole('button', { name: 'Left' }).tap();
        await expect(figure.getByRole('status')).toContainText('Photo 1');
        await expect(figure.getByText('Android key 21 is 15 in hex.')).toBeVisible();
        await expect(figure.getByText(/For Left, 15 in hex/)).toBeVisible();
      }
      expect(await figure.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  }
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
