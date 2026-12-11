import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { delimiter, join, resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import { featuredPhotoIds } from '../../src/content/featured-photo-ids';

test('failed imports leave the catalog and previously downloaded images untouched', async ({}, testInfo) => {
  const root = testInfo.outputPath('gallery');
  const images = join(root, 'public/images/photos/instagram');
  const catalog = join(root, 'src/data/photos.ts');
  const codes = featuredPhotoIds.map(id => id.slice(3));
  const first = `${codes[0]}.jpg`;
  await mkdir(images, { recursive: true });
  await mkdir(join(root, 'src/data'), { recursive: true });
  await writeFile(catalog, 'original catalog');
  await writeFile(join(images, first), 'original image');

  // Keep the CLI offline. The second download fails after a valid JPEG has arrived.
  await writeFile(join(root, 'curl'), `#!/usr/bin/env node
const url = process.argv.find(arg => arg.startsWith('https:'));
const scenario = process.env.SCENARIO;
if (url.includes('web_profile_info')) console.log(JSON.stringify({data: {user: {id: '1'}}}));
else if (url.includes('/feed/')) {
  const items = ${JSON.stringify(codes)}.map((code, i) => ({
    code, image_versions2: { candidates: [{ url: 'https://images.invalid/' + i }] }
  }));
  if (scenario === 'empty') items.forEach(item => delete item.image_versions2);
  if (scenario === 'partial') items.pop();
  console.log(JSON.stringify({items}));
} else if (url.endsWith('/1') && scenario === 'error') process.exit(22);
else if (url.endsWith('/1') && scenario === 'html') console.log('<html>Login</html>');
else process.stdout.write(require('node:fs').readFileSync(process.env.JPEG));
`, { mode: 0o755 });

  for (const scenario of ['empty', 'partial', 'error', 'html', 'success']) {
    const result = spawnSync(process.execPath, [resolve('scripts/import-instagram.mjs'), '--username', 'fixture'], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, SCENARIO: scenario, JPEG: resolve('public/images/photos/instagram', first), PATH: root + delimiter + process.env.PATH },
    });
    if (scenario === 'success') {
      expect(result.status, result.stderr).toBe(0);
      expect(await readFile(catalog, 'utf8')).toContain(featuredPhotoIds[0]);
      expect(await readFile(join(images, first))).toEqual(await readFile(resolve('public/images/photos/instagram', first)));
    } else {
      expect(result.status, scenario).toBe(1);
      expect(await readFile(catalog, 'utf8')).toBe('original catalog');
      expect(await readFile(join(images, first), 'utf8')).toBe('original image');
    }
  }
});
