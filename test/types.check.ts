// Compile-time assertions for the typed API. Checked by `npm run typecheck`, never executed.
import { createClient, type Specs } from '../src/index.ts';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
function assertType<T extends true>(_value?: T): void {}

const bc = createClient({ storeHash: 'abc', accessToken: 'token' });

export async function typedRequests(): Promise<void> {
  const product = await bc.get('/v3/catalog/products/{product_id}', { path: { product_id: 1 } });
  const name: string | undefined = product.data?.name;

  // @ts-expect-error path params are required when the path has placeholders
  await bc.get('/v3/catalog/products/{product_id}');

  // @ts-expect-error path param values are typed
  await bc.get('/v3/catalog/products/{product_id}', { path: { product_id: 'one' } });

  // string path params also take the numeric IDs the API returns
  await bc.get('/v3/content/pages/{pageId}', { path: { pageId: 1 } });

  await bc.get('/v3/catalog/products', { query: { 'id:in': [1, 2], include_fields: ['name'] } });

  // @ts-expect-error unknown query parameters are rejected
  await bc.get('/v3/catalog/products', { query: { not_a_param: 1 } });

  // @ts-expect-error unknown paths are rejected
  await bc.get('/v3/not/a/real/path');

  await bc.post('/v3/catalog/products', { body: { name: 'Widget', type: 'physical', weight: 1, price: 9.99 } });

  // @ts-expect-error methods are checked per path
  await bc.post('/v3/catalog/products/{product_id}', { path: { product_id: 1 } });

  const orders = await bc.get('/v2/orders');
  assertType<Equal<typeof orders, Specs.ManagementOrders.components['schemas']['order_Resp'][]>>();

  void name;
}

export async function pagination(): Promise<void> {
  for await (const product of bc.paginate('/v3/catalog/products', { query: { is_visible: true }, pageConcurrency: 3 })) {
    const id: number | undefined = product.id;
    void id;
  }

  const orders = await bc.all('/v2/orders', { query: { status_id: 11 } });
  const orderId: number | undefined = orders[0]?.id;
  void orderId;

  // @ts-expect-error single-resource endpoints cannot be paginated
  bc.paginate('/v3/catalog/products/{product_id}', { path: { product_id: 1 } });
}

export async function files(): Promise<void> {
  await bc.post('/v3/catalog/brands/{brand_id}/image', { path: { brand_id: 1 }, body: { image_file: new Blob([]) } });
  await bc.post('/v3/themes', { body: new FormData() });

  // @ts-expect-error binary fields take a Blob, not a string
  await bc.post('/v3/catalog/brands/{brand_id}/image', { path: { brand_id: 1 }, body: { image_file: 'logo.png' } });

  await bc.post('/v3/catalog/products/{product_id}/images', { path: { product_id: 1 }, body: { image_file: new Blob([]), is_thumbnail: true } });
  await bc.post('/v3/catalog/products/{product_id}/images', { path: { product_id: 1 }, body: { image_url: 'https://example.com/a.png' } });

  const download = await bc.get('/v3/storefront/redirects/imex/export/{uuid}/download', { path: { uuid: 'id' } });
  assertType<Equal<typeof download, string>>();
}

export async function escapeHatch(): Promise<void> {
  const result = await bc.request<{ data: { id: number } }>('get', '/v3/some/unpublished/{id}', { path: { id: 1 } });
  const id: number = result.data.id;
  void id;
}
