import { expect, test } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { profileContent } from '../../src/content/profile';
import { resumeDownload, resumeSkillGroups } from '../../src/data/resume';

const asset = 'public' + resumeDownload.href;
const signature = 'tests/e2e/resume-pdf.sha256';

function expectOnePage(pdf: Buffer) {
  const contents = pdf.toString('latin1');
  expect(contents.startsWith('%PDF-')).toBe(true);
  expect(contents.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  expect(contents).toContain('/MediaBox [0 0 612 792]');
}

test('one-page print view and downloadable resume stay in sync', async ({ page }) => {
  await page.goto('/resume');
  const print = page.locator('[data-resume-print]');
  await expect(print).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(print).toBeVisible();
  await expect(page.locator('.portfolio-site')).toBeHidden();
  await expect(print.getByRole('heading', { level: 3 })).toHaveText(['Descope', 'ID.me', 'Okta']);
  await expect(print.getByText('ID.me’s largest deal of the fiscal year', { exact: true })).toBeVisible();
  await expect(print).toContainText('Specialist Solutions Engineer of the Year FY23');
  await expect(print).toContainText('President’s Club in 2022 and 2023');
  await expect(print).toContainText('University of Pittsburgh');
  const [identity, , building] = resumeSkillGroups;
  for (const skill of [...identity.skills, 'Technical deal strategy', ...building.skills]) {
    await expect(print).toContainText(skill);
  }
  await page.evaluate(async title => {
    document.title = title;
    await document.fonts.ready;
  }, `${profileContent.name} - ${profileContent.role}`);
  const rendered = await page.pdf({ format: 'Letter', preferCSSPageSize: true, printBackground: true, tagged: true });
  expectOnePage(rendered);

  // PDF timestamps vary. Check the print layout, rendered content and saved bytes instead.
  const source = await Promise.all([
    readFile('src/app/resume/PrintResume.tsx', 'utf8'),
    readFile('src/app/resume/print.module.css', 'utf8'),
    print.evaluate(el => [el.textContent, ...Array.from(el.querySelectorAll('a'), a => a.href)]),
  ]);
  const sign = (pdf: Buffer) => createHash('sha256').update(JSON.stringify(source)).update(pdf).digest('hex');
  if (process.env.WRITE_RESUME_PDF === '1') {
    await writeFile(asset, rendered);
    await writeFile(signature, sign(rendered) + '\n');
  }
  const saved = await readFile(asset);
  expectOnePage(saved);
  expect(sign(saved), 'Regenerate the download with pnpm run resume:pdf').toBe((await readFile(signature, 'utf8')).trim());
});

test('resume downloads a named PDF without leaving the full experience', async ({ page, request }) => {
  const response = await request.get(resumeDownload.href, { headers: { Accept: 'text/markdown' } });
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect(response.headers()['content-disposition']).toContain('attachment');
  expect(response.headers()['x-robots-tag']).toContain('noindex');
  expect(await response.body()).toEqual(await readFile(asset));

  await page.setViewportSize({ width: 768, height: 920 });
  await page.goto('/resume');
  const link = page.getByRole('link', { name: 'Download 1-page PDF' });
  await expect(link).toBeInViewport();
  await page.evaluate(() => document.fonts.ready);
  await expect(link).toHaveCSS('height', '44px');
  await expect(link).toHaveAttribute('download', '');
  const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
  expect(download.suggestedFilename()).toBe('Steven-Barash-Resume.pdf');
  expect(await download.failure()).toBeNull();
  await expect(page).toHaveURL('/resume');
});
