// Logo and favicon uploads (restored afterwards) and a theme download and re-upload.
import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { BigCommerceError, type ResponseBody } from '../../src/index.ts';
import { Contract } from './support/contract.ts';
import { Cleanup, connect, pngFile, RUN_ID, skipWithoutStore, waitFor } from './support/sandbox.ts';

const contract = skipWithoutStore ? undefined : await Contract.load();

// BigCommerce appends `_<unix time>` to an uploaded file's name, so strip earlier runs' suffixes when restoring.
function originalFileName(url: string): string {
  return new URL(url).pathname.split('/').pop()!.replace(/(_\d{10})+(?=\.\w+$)/, '');
}

async function downloadFile(url: string, name: string): Promise<File> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not download ${url}: ${response.status}`);
  }
  const blob = await response.blob();
  return new File([blob], name, { type: blob.type });
}

describe('settings and themes', { skip: skipWithoutStore }, () => {
  const bc = connect();
  const cleanup = new Cleanup();
  const conform = contract!.assertConforms.bind(contract!);
  after(() => cleanup.run());

  // The API requires logo_image_url and favicon_url on every update, which the spec's request type
  // doesn't allow, so this sends the current settings with the changes through the untyped request.
  async function updateLogoSettings(changes: { type?: 'text' | 'image'; logo_text?: string }) {
    const { data: current } = await bc.get('/v3/settings/logo');
    return bc.request<ResponseBody<'/v3/settings/logo', 'put'>>('put', '/v3/settings/logo', { body: { ...current, ...changes } });
  }

  describe('logo and favicon', () => {
    let originalLogoUrl = '';
    let originalFaviconUrl = '';

    // Download the originals before changing anything, so the store can always be put back.
    before(async () => {
      const { data: original } = await bc.get('/v3/settings/logo');
      originalLogoUrl = original?.logo_image_url ?? '';
      originalFaviconUrl = original?.favicon_url ?? '';
      const logoFile = original?.type === 'image' && originalLogoUrl ? await downloadFile(originalLogoUrl, originalFileName(originalLogoUrl)) : undefined;
      const faviconFile = originalFaviconUrl ? await downloadFile(originalFaviconUrl, originalFileName(originalFaviconUrl)) : undefined;

      cleanup.add('restore the logo', async () => {
        if (logoFile) {
          await bc.post('/v3/settings/logo/image', { body: { LogoFile: logoFile } });
        }
        await updateLogoSettings({ type: original?.type, logo_text: original?.logo_text ?? '' });
      });
      cleanup.add('restore the favicon', async () => {
        if (faviconFile) {
          await bc.post('/v3/settings/favicon/image', { body: { FaviconFile: faviconFile } });
        }
      });
    });

    it('uploads a logo image', async (t) => {
      const uploaded = await bc.post('/v3/settings/logo/image', { body: { LogoFile: pngFile(`${RUN_ID}-logo.png`) } });
      conform(t, 'post', '/v3/settings/logo/image', uploaded);

      const settings = await bc.get('/v3/settings/logo');
      conform(t, 'get', '/v3/settings/logo', settings);
      assert.equal(settings.data?.type, 'image');
      assert.notEqual(settings.data?.logo_image_url, originalLogoUrl);
    });

    it('switches the logo to text', async (t) => {
      const updated = await updateLogoSettings({ type: 'text', logo_text: 'E2E' });
      conform(t, 'put', '/v3/settings/logo', updated);

      const settings = await bc.get('/v3/settings/logo');
      assert.equal(settings.data?.type, 'text');
      assert.equal(settings.data?.logo_text, 'E2E');
    });

    it('uploads a favicon', async (t) => {
      const uploaded = await bc.post('/v3/settings/favicon/image', { body: { FaviconFile: pngFile(`${RUN_ID}-favicon.png`) } });
      conform(t, 'post', '/v3/settings/favicon/image', uploaded);

      const settings = await bc.get('/v3/settings/logo');
      assert.notEqual(settings.data?.favicon_url, originalFaviconUrl);
    });
  });

  describe('themes', () => {
    it('downloads the active theme and uploads it as a new theme', { timeout: 600_000 }, async (t) => {
      const themes = await bc.get('/v3/themes');
      conform(t, 'get', '/v3/themes', themes);
      const active = themes.data!.find((theme) => theme.is_active)!;

      const downloadJob = await bc.post('/v3/themes/{uuid}/actions/download', {
        path: { uuid: active.uuid! },
        body: { which: 'last_activated' },
      });
      conform(t, 'post', '/v3/themes/{uuid}/actions/download', downloadJob);
      const downloaded = await waitFor('the theme download job', () => themeJobResult(downloadJob.job_id!), 300_000);
      const zip = await downloadFile(String(downloaded.download_url), `${RUN_ID}-theme.zip`);
      t.diagnostic(`downloaded ${active.name} (${(zip.size / 1024 / 1024).toFixed(1)} MB)`);

      const uploadOutcome = await bc
        .post('/v3/themes', { body: { file: zip } })
        .then((job) => ({ job }), (error: unknown) => ({ error }));
      if ('error' in uploadOutcome) {
        const { error } = uploadOutcome;
        if (error instanceof BigCommerceError && /limit|maximum/i.test(error.message)) {
          t.skip(`the store is at its theme limit: ${error.message}`);
          return;
        }
        throw error;
      }
      conform(t, 'post', '/v3/themes', uploadOutcome.job);

      const uploaded = await waitFor('the theme upload job', () => themeJobResult(uploadOutcome.job.job_id!), 300_000);
      const themeUuid = String(uploaded.theme_id);
      cleanup.add(`theme ${themeUuid}`, () => bc.delete('/v3/themes/{uuid}', { path: { uuid: themeUuid } }));

      const fetched = await bc.get('/v3/themes/{uuid}', { path: { uuid: themeUuid } });
      conform(t, 'get', '/v3/themes/{uuid}', fetched);
      assert.equal(fetched.data?.is_active, false);

      await bc.delete('/v3/themes/{uuid}', { path: { uuid: themeUuid } });
    });
  });

  async function themeJobResult(jobId: string): Promise<Record<string, unknown> | undefined> {
    const job = await bc.get('/v3/themes/jobs/{job_id}', { path: { job_id: jobId } });
    const status = job.data?.status;
    if (status === 'FAILED') {
      throw new Error(`Theme job ${jobId} failed: ${JSON.stringify(job.data?.errors)}`);
    }
    return status === 'COMPLETED' ? job.data?.result ?? {} : undefined;
  }
});
