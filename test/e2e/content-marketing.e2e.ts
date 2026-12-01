// Content and marketing lifecycles, including CSV imports, a binary export download, and webhooks.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { BigCommerceError, type ResponseBody } from '../../src/index.ts';
import { Contract } from './support/contract.ts';
import { Cleanup, connect, RUN_ID, skipWithoutStore, waitFor } from './support/sandbox.ts';

const contract = skipWithoutStore ? undefined : await Contract.load();
const notFound = (error: unknown) => error instanceof BigCommerceError && error.status === 404;
const slug = RUN_ID.replace(/[^a-z0-9-]/g, '');

describe('content and marketing', { skip: skipWithoutStore }, () => {
  const bc = connect();
  const cleanup = new Cleanup();
  const conform = contract!.assertConforms.bind(contract!);
  after(() => cleanup.run());

  // A coupon promotion can't be deleted while it still has codes.
  async function deletePromotion(promotionId: string): Promise<void> {
    const codes = await bc.get('/v3/promotions/{promotion_id}/codes', { path: { promotion_id: promotionId } });
    const ids = (codes.data ?? []).map((code) => code.id!);
    if (ids.length > 0) {
      await bc.delete('/v3/promotions/{promotion_id}/codes', { path: { promotion_id: promotionId }, query: { 'id:in': ids } });
    }
    await bc.delete('/v3/promotions/{id}', { path: { id: promotionId } });
  }

  describe('content', () => {
    it('manages a page', async (t) => {
      const created = await bc.post('/v3/content/pages', {
        body: [
          {
            name: `${RUN_ID} page`,
            type: 'page',
            body: '<p>E2E</p>',
            is_visible: false,
            channel_id: 1,
            parent_id: 0,
            is_homepage: false,
            is_customers_only: false,
            search_keywords: '',
          },
        ],
      });
      const page = Array.isArray(created.data) ? created.data[0] : created.data;
      const pageId = page!.id!;
      cleanup.add(`page ${pageId}`, () => bc.delete('/v3/content/pages/{pageId}', { path: { pageId } }));
      conform(t, 'post', '/v3/content/pages', created);

      const updated = await bc.put('/v3/content/pages/{pageId}', {
        path: { pageId },
        body: { channel_id: 1, parent_id: 0, sort_order: 0, meta_keywords: '', body: '<p>Updated</p>' },
      });
      conform(t, 'put', '/v3/content/pages/{pageId}', updated);

      const fetched = await bc.get('/v3/content/pages/{pageId}', { path: { pageId }, query: { include: ['body'] } });
      conform(t, 'get', '/v3/content/pages/{pageId}', fetched);

      await bc.delete('/v3/content/pages/{pageId}', { path: { pageId } });
      await assert.rejects(bc.get('/v3/content/pages/{pageId}', { path: { pageId } }), notFound);
    });

    it('manages a blog post', async (t) => {
      const created = await bc.post('/v2/blog/posts', { body: { title: `${RUN_ID} post`, body: '<p>E2E</p>', is_published: false } });
      // The spec's response schema omits the id the API returns.
      const id = (created as typeof created & { id: number }).id;
      cleanup.add(`blog post ${id}`, () => bc.delete('/v2/blog/posts/{id}', { path: { id } }));
      conform(t, 'post', '/v2/blog/posts', created);

      const updated = await bc.put('/v2/blog/posts/{id}', { path: { id }, body: { title: `${RUN_ID} post`, body: '<p>Updated</p>', is_published: false } });
      conform(t, 'put', '/v2/blog/posts/{id}', updated);

      const fetched = await bc.get('/v2/blog/posts/{id}', { path: { id } });
      conform(t, 'get', '/v2/blog/posts/{id}', fetched);
      assert.equal(fetched.body, '<p>Updated</p>');

      await bc.delete('/v2/blog/posts/{id}', { path: { id } });
    });

    it('manages a script', async (t) => {
      const created = await bc.post('/v3/content/scripts', {
        body: {
          name: `${RUN_ID} script`,
          kind: 'src',
          src: 'https://example.com/bc-api-client-e2e.js',
          load_method: 'default',
          location: 'footer',
          visibility: 'storefront',
          consent_category: 'essential',
          auto_uninstall: true,
          enabled: false,
          channel_id: 1,
        },
      });
      const uuid = created.data!.uuid!;
      cleanup.add(`script ${uuid}`, () => bc.delete('/v3/content/scripts/{uuid}', { path: { uuid } }));
      conform(t, 'post', '/v3/content/scripts', created);

      const updated = await bc.put('/v3/content/scripts/{uuid}', { path: { uuid }, body: { description: 'E2E script' } });
      conform(t, 'put', '/v3/content/scripts/{uuid}', updated);

      const fetched = await bc.get('/v3/content/scripts/{uuid}', { path: { uuid } });
      conform(t, 'get', '/v3/content/scripts/{uuid}', fetched);
      assert.equal(fetched.data?.description, 'E2E script');

      await bc.delete('/v3/content/scripts/{uuid}', { path: { uuid } });
    });

    it('manages a widget template and a widget', async (t) => {
      const template = await bc.post('/v3/content/widget-templates', {
        body: { name: `${RUN_ID} template`, template: '<p>{{text}}</p>' },
      });
      const templateUuid = template.data!.uuid!;
      cleanup.add(`widget template ${templateUuid}`, () =>
        bc.delete('/v3/content/widget-templates/{uuid}', { path: { uuid: templateUuid } }),
      );
      conform(t, 'post', '/v3/content/widget-templates', template);

      const widget = await bc.post('/v3/content/widgets', {
        body: { name: `${RUN_ID} widget`, widget_template_uuid: templateUuid, widget_configuration: { text: 'Hello' } },
      });
      const widgetUuid = widget.data!.uuid!;
      cleanup.add(`widget ${widgetUuid}`, () => bc.delete('/v3/content/widgets/{uuid}', { path: { uuid: widgetUuid } }));
      conform(t, 'post', '/v3/content/widgets', widget);

      const updated = await bc.put('/v3/content/widgets/{uuid}', {
        path: { uuid: widgetUuid },
        body: { widget_configuration: { text: 'Updated' } },
      });
      conform(t, 'put', '/v3/content/widgets/{uuid}', updated);

      const preview = await bc.post('/v3/content/widget-templates/{uuid}/preview', {
        path: { uuid: templateUuid },
        body: { widget_configuration: { text: 'Preview' } },
      });
      conform(t, 'post', '/v3/content/widget-templates/{uuid}/preview', preview);
      assert.match(preview.data?.html ?? '', /Preview/);

      await bc.delete('/v3/content/widgets/{uuid}', { path: { uuid: widgetUuid } });
      await bc.delete('/v3/content/widget-templates/{uuid}', { path: { uuid: templateUuid } });
    });
  });

  describe('redirects', () => {
    let siteId = 0;
    let domain = '';

    it('upserts and reads a redirect', async (t) => {
      const sites = await bc.get('/v3/sites', { query: { 'channel_id:in': [1] } });
      siteId = sites.data![0]!.id!;
      domain = new URL(sites.data![0]!.url!).host;

      const upserted = await bc.put('/v3/storefront/redirects', {
        body: [{ from_path: `/${slug}-manual`, site_id: siteId, to: { type: 'url', url: 'https://example.com/manual' } }],
      });
      conform(t, 'put', '/v3/storefront/redirects', upserted);

      const fetched = await bc.get('/v3/storefront/redirects', { query: { keyword: `${slug}-manual` } });
      conform(t, 'get', '/v3/storefront/redirects', fetched);
      const ids = (fetched.data ?? []).map((redirect) => redirect.id!);
      cleanup.add(`redirects ${ids}`, () => bc.delete('/v3/storefront/redirects', { query: { 'id:in': ids } }));
      assert.deepEqual(fetched.data?.map((redirect) => redirect.from_path), [`/${slug}-manual`]);
    });

    it('imports redirects from a CSV file', async (t) => {
      const csv = [
        'Domain,Old Path,Manual URL/Path,Dynamic Target Type,Dynamic Target ID',
        `${domain},/${slug}-imported,https://example.com/imported,,`,
      ].join('\n');

      const job = await bc.post('/v3/storefront/redirects/imex/import', {
        body: { import_file: new File([csv], 'redirects.csv', { type: 'text/csv' }) },
      });
      conform(t, 'post', '/v3/storefront/redirects/imex/import', job);

      const finished = await waitFor('the redirect import job', async () => {
        const jobs = await bc.get('/v3/storefront/redirects/imex/jobs', { query: { id: job.id } });
        const status = jobs.data?.[0]?.status;
        return status === 'complete' || status === 'failed' ? jobs.data![0]! : undefined;
      });
      assert.equal(finished.status, 'complete', `import job finished with ${JSON.stringify(finished)}`);

      const imported = await bc.get('/v3/storefront/redirects', { query: { keyword: `${slug}-imported` } });
      const ids = (imported.data ?? []).map((redirect) => redirect.id!);
      cleanup.add(`imported redirects ${ids}`, () => bc.delete('/v3/storefront/redirects', { query: { 'id:in': ids } }));
      assert.equal(ids.length, 1);
    });

    it('exports redirects and downloads the CSV', async (t) => {
      const job = await bc.post('/v3/storefront/redirects/imex/export', { body: { site_id: siteId } });
      conform(t, 'post', '/v3/storefront/redirects/imex/export', job);

      await waitFor('the redirect export job', async () => {
        const jobs = await bc.get('/v3/storefront/redirects/imex/jobs', { query: { id: job.id } });
        const status = jobs.data?.[0]?.status;
        assert.notEqual(status, 'failed', 'export job failed');
        return status === 'complete' ? status : undefined;
      });

      // The spec says application/octet-stream, so the type is Blob, but the API sends text/csv,
      // which the client returns as a string.
      const download: unknown = await bc.get('/v3/storefront/redirects/imex/export/{uuid}/download', { path: { uuid: job.id! } });
      const csv = download instanceof Blob ? await download.text() : String(download);
      assert.match(csv, /^Domain,Old Path/);
      assert.match(csv, new RegExp(`/${slug}-manual`));
    });
  });

  describe('marketing', () => {
    it('manages a V2 coupon', async (t) => {
      const coupon = {
        name: `${RUN_ID} coupon`,
        code: `E2E${Date.now()}`,
        type: 'per_total_discount' as const,
        amount: '1.00',
        applies_to: { entity: 'categories' as const, ids: [0] },
        enabled: false,
      };
      const created = await bc.post('/v2/coupons', { body: coupon });
      const id = created.id!;
      cleanup.add(`coupon ${id}`, () => bc.delete('/v2/coupons/{id}', { path: { id } }));
      conform(t, 'post', '/v2/coupons', created);

      const updated = await bc.put('/v2/coupons/{id}', { path: { id }, body: { ...coupon, amount: '2.00' } });
      conform(t, 'put', '/v2/coupons/{id}', updated);

      // The documented `id` filter is ignored by the API; min_id and max_id work.
      const listed = await bc.get('/v2/coupons', { query: { min_id: id, max_id: id } });
      conform(t, 'get', '/v2/coupons', listed);
      assert.equal(Number(listed?.[0]?.amount), 2);

      await bc.delete('/v2/coupons/{id}', { path: { id } });
    });

    it('manages a gift certificate', async (t) => {
      const created = await bc.post('/v2/gift_certificates', {
        body: {
          to_name: 'E2E Recipient',
          to_email: 'recipient@example.com',
          from_name: 'E2E Sender',
          from_email: 'sender@example.com',
          amount: '5.00',
        },
      });
      const id = created.id!;
      cleanup.add(`gift certificate ${id}`, () => bc.delete('/v2/gift_certificates/{id}', { path: { id } }));
      conform(t, 'post', '/v2/gift_certificates', created);

      const fetched = await bc.get('/v2/gift_certificates/{id}', { path: { id } });
      conform(t, 'get', '/v2/gift_certificates/{id}', fetched);

      await bc.delete('/v2/gift_certificates/{id}', { path: { id } });
    });

    it('creates a bulk coupon promotion and imports codes from a CSV file', async (t) => {
      // The spec requires is_featured_promotion and two other flags, but the API rejects is_featured_promotion
      // on stores without featured promotions, so this goes through the untyped request.
      const created = await bc.request<ResponseBody<'/v3/promotions', 'post'>>('post', '/v3/promotions', {
        body: {
          name: `${RUN_ID} promotion`,
          redemption_type: 'COUPON',
          coupon_type: 'BULK',
          status: 'DISABLED',
          rules: [{ action: { cart_value: { discount: { fixed_amount: '1' } } }, apply_once: true }],
        },
      });
      const promotionId = String(created.data!.id!);
      cleanup.add(`promotion ${promotionId}`, () => deletePromotion(promotionId));
      conform(t, 'post', '/v3/promotions', created);

      const code = `E2E-IMPORT-${Date.now()}`;
      const csv = ['code,max_uses,max_uses_per_customer,valid_from,valid_until', `${code},10,1,,`].join('\n');
      const task = await bc.post('/v3/promotions/{promotion_id}/import-codes', {
        path: { promotion_id: promotionId },
        body: { importfile: new File([csv], 'codes.csv', { type: 'text/csv' }) },
      });
      conform(t, 'post', '/v3/promotions/{promotion_id}/import-codes', task);

      const codes = await waitFor('the imported coupon code', async () => {
        const listed = await bc.get('/v3/promotions/{promotion_id}/codes', { path: { promotion_id: promotionId } });
        return listed.data?.some((entry) => entry.code === code) ? listed : undefined;
      });
      conform(t, 'get', '/v3/promotions/{promotion_id}/codes', codes);

      await deletePromotion(promotionId);
      await assert.rejects(bc.get('/v3/promotions/{id}', { path: { id: promotionId } }), notFound);
    });
  });

  describe('webhooks', () => {
    it('manages an inactive webhook', async (t) => {
      const created = await bc.post('/v3/hooks', {
        body: { scope: 'store/product/updated', destination: `https://example.com/${slug}`, is_active: false },
      });
      const webhookId = created.data!.id!;
      const path = { webhook_id: webhookId };
      cleanup.add(`webhook ${webhookId}`, () => bc.delete('/v3/hooks/{webhook_id}', { path }));
      conform(t, 'post', '/v3/hooks', created);

      const updated = await bc.put('/v3/hooks/{webhook_id}', { path, body: { scope: 'store/product/created' } });
      conform(t, 'put', '/v3/hooks/{webhook_id}', updated);

      const fetched = await bc.get('/v3/hooks/{webhook_id}', { path });
      conform(t, 'get', '/v3/hooks/{webhook_id}', fetched);
      assert.equal(fetched.data?.scope, 'store/product/created');
      assert.equal(fetched.data?.is_active, false);

      await bc.delete('/v3/hooks/{webhook_id}', { path });
    });
  });
});
