// Catalog lifecycles: brands, category trees, and products with their sub-resources, including image uploads.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { BigCommerceError } from '../../src/index.ts';
import { Contract } from './support/contract.ts';
import { Cleanup, connect, pngFile, RUN_ID, skipWithoutStore } from './support/sandbox.ts';

const contract = skipWithoutStore ? undefined : await Contract.load();
const notFound = (error: unknown) => error instanceof BigCommerceError && error.status === 404;

describe('catalog', { skip: skipWithoutStore }, () => {
  const bc = connect();
  const cleanup = new Cleanup();
  const conform = contract!.assertConforms.bind(contract!);
  after(() => cleanup.run());

  describe('brands', () => {
    let brandId = 0;
    const brand = () => ({ path: { brand_id: brandId } });

    it('creates, updates, and reads a brand', async (t) => {
      const created = await bc.post('/v3/catalog/brands', { body: { name: `${RUN_ID} brand` } });
      conform(t, 'post', '/v3/catalog/brands', created);
      brandId = created.data!.id!;
      cleanup.add(`brand ${brandId}`, () => bc.delete('/v3/catalog/brands/{brand_id}', brand()));

      const updated = await bc.put('/v3/catalog/brands/{brand_id}', { ...brand(), body: { name: `${RUN_ID} brand`, page_title: 'E2E brand' } });
      conform(t, 'put', '/v3/catalog/brands/{brand_id}', updated);

      const fetched = await bc.get('/v3/catalog/brands/{brand_id}', brand());
      conform(t, 'get', '/v3/catalog/brands/{brand_id}', fetched);
      assert.equal(fetched.data?.page_title, 'E2E brand');
    });

    it('uploads and removes a brand image', async (t) => {
      const uploaded = await bc.post('/v3/catalog/brands/{brand_id}/image', { ...brand(), body: { image_file: pngFile() } });
      conform(t, 'post', '/v3/catalog/brands/{brand_id}/image', uploaded);
      assert.match(uploaded.data?.image_url ?? '', /^https:\/\//);

      await bc.delete('/v3/catalog/brands/{brand_id}/image', brand());
      const fetched = await bc.get('/v3/catalog/brands/{brand_id}', brand());
      assert.equal(fetched.data?.image_url, '');
    });

    it('deletes the brand', async () => {
      await bc.delete('/v3/catalog/brands/{brand_id}', brand());
      await assert.rejects(bc.get('/v3/catalog/brands/{brand_id}', brand()), notFound);
    });
  });

  describe('categories', () => {
    let categoryId = 0;
    const byId = () => ({ query: { 'category_id:in': [categoryId] } });

    it('creates, updates, and reads a category in the default tree', async (t) => {
      const trees = await bc.get('/v3/catalog/trees');
      conform(t, 'get', '/v3/catalog/trees', trees);
      const treeId = trees.data![0]!.id!;

      const created = await bc.post('/v3/catalog/trees/categories', {
        body: [{ name: `${RUN_ID} category`, tree_id: treeId, parent_id: 0, is_visible: false }],
      });
      conform(t, 'post', '/v3/catalog/trees/categories', created);
      categoryId = created.data![0]!.category_id!;
      cleanup.add(`category ${categoryId}`, () => bc.delete('/v3/catalog/trees/categories', byId()));

      await bc.put('/v3/catalog/trees/categories', { body: [{ category_id: categoryId, description: '<p>E2E</p>' }] });
      const fetched = await bc.get('/v3/catalog/trees/categories', byId());
      conform(t, 'get', '/v3/catalog/trees/categories', fetched);
      assert.equal(fetched.data?.[0]?.description, '<p>E2E</p>');
    });

    it('uploads and removes a category image', async (t) => {
      const uploaded = await bc.post('/v3/catalog/categories/{category_id}/image', {
        path: { category_id: categoryId },
        body: { image_file: pngFile() },
      });
      conform(t, 'post', '/v3/catalog/categories/{category_id}/image', uploaded);
      assert.match(uploaded.data?.image_url ?? '', /^https:\/\//);

      await bc.delete('/v3/catalog/categories/{category_id}/image', { path: { category_id: categoryId } });
    });

    it('manages category metafields', async (t) => {
      const path = { category_id: categoryId };
      const created = await bc.post('/v3/catalog/categories/{category_id}/metafields', {
        path,
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: RUN_ID, permission_set: 'app_only' },
      });
      conform(t, 'post', '/v3/catalog/categories/{category_id}/metafields', created);

      const listed = await bc.get('/v3/catalog/categories/{category_id}/metafields', { path });
      conform(t, 'get', '/v3/catalog/categories/{category_id}/metafields', listed);
      assert.deepEqual(listed.data?.map((metafield) => metafield.value), [RUN_ID]);

      await bc.delete('/v3/catalog/categories/{category_id}/metafields/{metafield_id}', {
        path: { ...path, metafield_id: created.data!.id! },
      });
    });

    it('deletes the category', async () => {
      await bc.delete('/v3/catalog/trees/categories', byId());
      const remaining = await bc.get('/v3/catalog/trees/categories', byId());
      assert.deepEqual(remaining.data ?? [], []);
    });
  });

  describe('products', () => {
    let productId = 0;
    const product = () => ({ path: { product_id: productId } });

    it('creates a product, an option, and variants', async (t) => {
      const created = await bc.post('/v3/catalog/products', {
        body: { name: `${RUN_ID} product`, type: 'physical', weight: 1.5, price: 10, is_visible: false },
      });
      conform(t, 'post', '/v3/catalog/products', created);
      productId = created.data!.id!;
      cleanup.add(`product ${productId}`, () => bc.delete('/v3/catalog/products/{product_id}', product()));

      const option = await bc.post('/v3/catalog/products/{product_id}/options', {
        ...product(),
        body: { display_name: 'Color', type: 'radio_buttons', option_values: [{ label: 'Red', sort_order: 0 }, { label: 'Blue', sort_order: 1 }] },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/options', option);
      const optionId = option.data!.id!;

      await Promise.all(
        option.data!.option_values!.map(async (value) => {
          const variant = await bc.post('/v3/catalog/products/{product_id}/variants', {
            ...product(),
            body: { sku: `${RUN_ID}-${value.label!.toLowerCase()}`, option_values: [{ id: value.id!, option_id: optionId }] },
          });
          conform(t, 'post', '/v3/catalog/products/{product_id}/variants', variant);
        }),
      );

      const variants = await bc.get('/v3/catalog/products/{product_id}/variants', product());
      conform(t, 'get', '/v3/catalog/products/{product_id}/variants', variants);
      assert.deepEqual(variants.data?.map((variant) => variant.sku).sort(), [`${RUN_ID}-blue`, `${RUN_ID}-red`]);
    });

    it('updates a variant', async (t) => {
      const variants = await bc.get('/v3/catalog/products/{product_id}/variants', product());
      const variantId = variants.data![0]!.id!;
      const path = { product_id: productId, variant_id: variantId };

      const updated = await bc.put('/v3/catalog/products/{product_id}/variants/{variant_id}', { path, body: { price: 12.5 } });
      conform(t, 'put', '/v3/catalog/products/{product_id}/variants/{variant_id}', updated);

      const fetched = await bc.get('/v3/catalog/products/{product_id}/variants/{variant_id}', { path });
      conform(t, 'get', '/v3/catalog/products/{product_id}/variants/{variant_id}', fetched);
      assert.equal(fetched.data?.price, 12.5);
    });

    it('manages option values', async (t) => {
      const options = await bc.get('/v3/catalog/products/{product_id}/options', product());
      conform(t, 'get', '/v3/catalog/products/{product_id}/options', options);
      const option = options.data!.find((candidate) => candidate.display_name === 'Color')!;
      const path = { product_id: productId, option_id: option.id! };

      const created = await bc.post('/v3/catalog/products/{product_id}/options/{option_id}/values', {
        path,
        body: { label: 'Green', sort_order: 3 },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/options/{option_id}/values', created);
      const valuePath = { ...path, value_id: created.data!.id! };

      const updated = await bc.put('/v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}', {
        path: valuePath,
        body: { label: 'Forest green', sort_order: 3 },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}', updated);

      await bc.delete('/v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}', { path: valuePath });
      const values = await bc.get('/v3/catalog/products/{product_id}/options/{option_id}/values', { path });
      assert.deepEqual(values.data?.map((value) => value.label).sort(), ['Blue', 'Red']);
    });

    it('manages a modifier and uploads a modifier value image', async (t) => {
      const created = await bc.post('/v3/catalog/products/{product_id}/modifiers', {
        ...product(),
        body: {
          type: 'radio_buttons',
          required: false,
          display_name: 'Gift wrap',
          option_values: [
            { label: 'Yes', is_default: false, sort_order: 0 },
            { label: 'No', is_default: true, sort_order: 1 },
          ],
        },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/modifiers', created);
      const modifierId = created.data!.id!;
      const valueId = created.data!.option_values![0]!.id!;

      const image = await bc.post('/v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image', {
        path: { product_id: productId, modifier_id: modifierId, value_id: valueId },
        body: { image_file: pngFile() },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image', image);
      assert.match(image.data?.image_url ?? '', /^https:\/\//);

      const path = { product_id: productId, modifier_id: modifierId };
      const updated = await bc.put('/v3/catalog/products/{product_id}/modifiers/{modifier_id}', {
        path,
        body: { display_name: 'Gift wrapping' },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/modifiers/{modifier_id}', updated);

      await bc.delete('/v3/catalog/products/{product_id}/modifiers/{modifier_id}', { path });
      await assert.rejects(bc.get('/v3/catalog/products/{product_id}/modifiers/{modifier_id}', { path }), notFound);
    });

    it('uploads, updates, and deletes a product image', async (t) => {
      const uploaded = await bc.request<{ data: { id: number; url_standard: string } }>('post', '/v3/catalog/products/{product_id}/images', {
        ...product(),
        body: { image_file: pngFile(), is_thumbnail: true },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/images', uploaded);
      assert.match(uploaded.data.url_standard, /^https:\/\//);
      const path = { product_id: productId, image_id: uploaded.data.id };

      const updated = await bc.put('/v3/catalog/products/{product_id}/images/{image_id}', { path, body: { description: 'E2E image' } });
      conform(t, 'put', '/v3/catalog/products/{product_id}/images/{image_id}', updated);

      const images = await bc.get('/v3/catalog/products/{product_id}/images', product());
      conform(t, 'get', '/v3/catalog/products/{product_id}/images', images);
      assert.deepEqual(images.data?.map((image) => image.description), ['E2E image']);

      await bc.delete('/v3/catalog/products/{product_id}/images/{image_id}', { path });
    });

    it('manages custom fields', async (t) => {
      const created = await bc.post('/v3/catalog/products/{product_id}/custom-fields', {
        ...product(),
        body: { name: 'Material', value: 'Acetate' },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/custom-fields', created);
      const path = { product_id: productId, custom_field_id: created.data!.id! };

      const updated = await bc.put('/v3/catalog/products/{product_id}/custom-fields/{custom_field_id}', {
        path,
        body: { name: 'Material', value: 'Titanium' },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/custom-fields/{custom_field_id}', updated);

      const listed = await bc.get('/v3/catalog/products/{product_id}/custom-fields', product());
      conform(t, 'get', '/v3/catalog/products/{product_id}/custom-fields', listed);
      assert.deepEqual(listed.data?.map((field) => field.value), ['Titanium']);

      await bc.delete('/v3/catalog/products/{product_id}/custom-fields/{custom_field_id}', { path });
    });

    it('manages bulk pricing rules', async (t) => {
      const created = await bc.post('/v3/catalog/products/{product_id}/bulk-pricing-rules', {
        ...product(),
        body: { quantity_min: 5, quantity_max: 9, type: 'percent', amount: 5 },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/bulk-pricing-rules', created);
      const path = { product_id: productId, bulk_pricing_rule_id: created.data!.id! };

      const updated = await bc.put('/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}', {
        path,
        body: { id: path.bulk_pricing_rule_id, quantity_min: 5, quantity_max: 9, type: 'percent', amount: 10 },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}', updated);

      const fetched = await bc.get('/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}', { path });
      conform(t, 'get', '/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}', fetched);
      assert.equal(fetched.data?.amount, 10);

      await bc.delete('/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}', { path });
    });

    it('manages product metafields', async (t) => {
      const created = await bc.post('/v3/catalog/products/{product_id}/metafields', {
        ...product(),
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: RUN_ID, permission_set: 'app_only' },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/metafields', created);
      const path = { product_id: productId, metafield_id: created.data!.id! };

      const updated = await bc.put('/v3/catalog/products/{product_id}/metafields/{metafield_id}', {
        path,
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: 'updated', permission_set: 'app_only' },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/metafields/{metafield_id}', updated);

      const fetched = await bc.get('/v3/catalog/products/{product_id}/metafields/{metafield_id}', { path });
      conform(t, 'get', '/v3/catalog/products/{product_id}/metafields/{metafield_id}', fetched);
      assert.equal(fetched.data?.value, 'updated');

      await bc.delete('/v3/catalog/products/{product_id}/metafields/{metafield_id}', { path });
    });

    it('manages reviews', async (t) => {
      const created = await bc.post('/v3/catalog/products/{product_id}/reviews', {
        ...product(),
        body: {
          title: 'E2E review',
          text: 'Written by the bc-api-client e2e suite.',
          status: 'pending',
          rating: 5,
          name: 'E2E',
          email: 'e2e@example.com',
          date_reviewed: new Date().toISOString(),
        },
      });
      conform(t, 'post', '/v3/catalog/products/{product_id}/reviews', created);
      const path = { product_id: productId, review_id: created.data!.id! };

      const updated = await bc.put('/v3/catalog/products/{product_id}/reviews/{review_id}', {
        path,
        body: { title: 'E2E review', status: 'approved', date_reviewed: new Date().toISOString() },
      });
      conform(t, 'put', '/v3/catalog/products/{product_id}/reviews/{review_id}', updated);
      assert.equal(updated.data?.status, 'approved');

      await bc.delete('/v3/catalog/products/{product_id}/reviews/{review_id}', { path });
    });

    it('deletes the product', async () => {
      await bc.delete('/v3/catalog/products/{product_id}', product());
      await assert.rejects(bc.get('/v3/catalog/products/{product_id}', product()), notFound);
    });
  });
});
